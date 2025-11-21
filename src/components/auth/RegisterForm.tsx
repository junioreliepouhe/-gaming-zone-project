// E:\gaming-zone-project\src\components\auth\RegisterForm.tsx
'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  onAuthStateChanged,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { doc, setDoc, updateDoc } from 'firebase/firestore'; // Retiré getDoc car non utilisé
import { auth, db } from '@/lib/firebase';

const RegisterForm: React.FC = () => {
  const [step, setStep] = useState<1 | 1.5 | 2 | 3>(1); // 1: Form, 1.5: Email Verification Pending, 2: Phone Verification, 3: Success
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);
  const [isRecaptchaResolved, setIsRecaptchaResolved] = useState(false); 
  const router = useRouter();

  // Listener pour la vérification d'email
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user && user.emailVerified && step === 1.5) { // Si l'email est vérifié et nous étions en attente
        console.log("Email vérifié ! Passage à l'étape 2 (vérification téléphone).");
        setMessage("Votre email a été vérifié ! Maintenant, vérifions votre numéro de téléphone.");
        
        // Met à jour Firestore pour marquer l'email comme vérifié
        // Assurez-vous que le document utilisateur existe avant de tenter une mise à jour
        const userDocRef = doc(db, 'users', user.uid);
        try {
            await updateDoc(userDocRef, {
              isEmailVerified: true,
            });
            console.log("Firestore: isEmailVerified mis à jour.");
        } catch (dbError) {
            console.error("Erreur lors de la mise à jour Firestore pour isEmailVerified:", dbError);
            setError("Erreur interne: impossible de marquer l'email comme vérifié dans la base de données.");
            // Potentiellement, forcer l'utilisateur à réessayer ou à contacter le support
        }

        setStep(2); // Passe à l'étape de vérification du téléphone
        setError(null);
      }
    });
    return unsubscribe; // Nettoyage du listener
  }, [step]);


  // Initialisation du reCAPTCHA (uniquement pour l'étape 2)
  useEffect(() => {
    if (step === 2 && recaptchaContainerRef.current && !recaptchaVerifierRef.current) {
      console.log("Initialisation/Réinitialisation du reCAPTCHA...");
      setIsRecaptchaResolved(false); 
      setError(null);
      setMessage("Veuillez résoudre le reCAPTCHA ci-dessous pour vérifier votre numéro de téléphone.");

      recaptchaVerifierRef.current = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
        'size': 'normal', 
        'callback': (response: string) => {
          console.log("reCAPTCHA résolu ! Jeton:", response);
          setMessage("reCAPTCHA résolu. Vous pouvez maintenant cliquer sur 'VALIDER' pour envoyer le code SMS.");
          setError(null);
          setIsRecaptchaResolved(true); 
        },
        'expired-callback': () => {
          console.error("Le reCAPTCHA a expiré.");
          setError("Le reCAPTCHA a expiré, veuillez réessayer en résolvant à nouveau.");
          setMessage(null);
          setIsRecaptchaResolved(false); 
          if (recaptchaVerifierRef.current) {
            recaptchaVerifierRef.current.clear();
            recaptchaVerifierRef.current = null; 
          }
        },
        'error-callback': (err: unknown) => { 
          console.error("Erreur reCAPTCHA:", err);
          setError("Une erreur est survenue avec reCAPTCHA. Veuillez réessayer. (Voir console pour détails)");
          setMessage(null);
          setIsRecaptchaResolved(false); 
        }
      });

      recaptchaVerifierRef.current.render()
        .then(() => console.log("reCAPTCHA rendu."))
        .catch(err => {
            console.error("Erreur lors du rendu du reCAPTCHA:", err);
            setError("Impossible d'afficher le reCAPTCHA. Vérifiez votre connexion ou la console Firebase.");
            setIsRecaptchaResolved(false); 
        });
    }

    return () => {
        if (recaptchaVerifierRef.current) {
            console.log("Nettoyage du reCAPTCHA.");
            recaptchaVerifierRef.current.clear();
            recaptchaVerifierRef.current = null;
            setIsRecaptchaResolved(false); 
        }
    };
  }, [step]); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
    setMessage(null);
  };

  const validateStep1 = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
      setError('Veuillez remplir tous les champs.');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        setError("L'adresse email est invalide."); // Correction: ' -> &apos;
        return false;
    }
    if (!/^\+237[2-36-8]\d{8}$/.test(formData.phone)) {
        setError("Le numéro de téléphone doit être au format +237XXXXXXXXX (ex: +237699123456).");
        return false;
    }
    return true;
  };

  const handleRegisterAndSendEmailVerification = async () => {
    setError(null);
    setMessage(null);
    setLoading(true);

    if (!validateStep1()) {
      setLoading(false);
      return;
    }
    
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: `${formData.firstName} ${formData.lastName}`,
      });

      // Envoie l'email de vérification
      // On vérifiera user.emailVerified après la création, pas avant, car il sera toujours false.
      await sendEmailVerification(user);
      console.log("Email de vérification envoyé.");
      setMessage("Un email de vérification a été envoyé à votre adresse. Veuillez le vérifier pour continuer.");
      setStep(1.5); // Passe à l'étape d'attente de vérification d'email
      
      await setDoc(doc(db, 'users', user.uid), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phone,
        role: 'standard',
        createdAt: new Date(),
        balance: 0,
        loyaltyPoints: 0,
        level: 1,
        isEmailVerified: user.emailVerified, // Sera false ici, mis à jour par onAuthStateChanged après clic
        isPhoneVerified: false, 
      });

    } catch (err) {
      console.error("Erreur d'inscription:", err);
      let errorMessage = "Une erreur est survenue lors de l'inscription.";
      if (err instanceof FirebaseError) {
        switch (err.code) {
          case 'auth/email-already-in-use':
            errorMessage = "Cette adresse email est déjà utilisée. Veuillez vous connecter ou utiliser une autre adresse.";
            break;
          case 'auth/invalid-email':
            errorMessage = "L'adresse email est invalide."; // Correction: ' -> &apos;
            break;
          case 'auth/weak-password':
            errorMessage = "Le mot de passe est trop faible.";
            break;
          case 'auth/invalid-phone-number':
            errorMessage = "Numéro de téléphone invalide. Veuillez vérifier le format (+237XXXXXXXXX).";
            break;
          case 'auth/quota-exceeded':
            errorMessage = "Trop de requêtes. Veuillez réessayer plus tard.";
            break;
          case 'auth/missing-client-identifier':
            errorMessage = "Une validation de sécurité (reCAPTCHA) est nécessaire. Réessayez.";
            break;
          case 'auth/web-storage-unsupported':
            errorMessage = "Votre navigateur ne prend pas en charge le stockage web nécessaire pour l'authentification. Veuillez essayer un autre navigateur ou activer les cookies.";
            break;
          case 'auth/network-request-failed':
            errorMessage = "Problème de connexion réseau. Veuillez vérifier votre internet.";
            break;
          case 'auth/operation-not-allowed':
            errorMessage = "L'authentification par email/mot de passe n'est pas activée. Contactez l'administrateur.";
            break;
          default:
            errorMessage = `Erreur d'inscription. (${err.code}). Veuillez réessayer.`;
        }
      } else if (err && typeof err === 'object' && 'code' in err && 
                 (err as { code: string }).code === 'permission-denied') { 
          errorMessage = "Erreur de base de données : Permissions insuffisantes pour enregistrer votre profil. Contactez le support.";
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };


  const handleVerifyPhoneCode = async () => {
    setError(null);
    setMessage(null);
    setLoading(true);

    if (!recaptchaVerifierRef.current) {
        setError("Erreur: le reCAPTCHA n'est pas prêt. Veuillez rafraîchir la page.");
        setLoading(false);
        return;
    }

    if (!confirmationResult) { // Si le SMS n'a pas encore été envoyé
        if (isRecaptchaResolved) { 
            try {
                const appVerifier = recaptchaVerifierRef.current;
                console.log("Tentative d'envoi de SMS via reCAPTCHA.");
                const result = await signInWithPhoneNumber(auth, formData.phone, appVerifier);
                setConfirmationResult(result);
                setMessage("Code de vérification envoyé par SMS à " + formData.phone + ". Veuillez entrer le code.");
                setIsRecaptchaResolved(false); 
            } catch (err) {
                console.error("Erreur lors de l'envoi du SMS initial:", err);
                let errorMessage = "Échec de l'envoi du code SMS. Vérifiez le numéro ou réessayez.";
                if (err instanceof FirebaseError) {
                    if (err.code === 'auth/missing-client-identifier') {
                        errorMessage = "Le reCAPTCHA est nécessaire pour cette action."; 
                    } else if (err.code === 'auth/invalid-phone-number') {
                        errorMessage = "Le numéro de téléphone est invalide. Vérifiez le format (+237XXXXXXXXX).";
                    } else if (err.code === 'auth/too-many-requests') {
                        errorMessage = "Trop de tentatives d'envoi. Veuillez patienter et réessayer.";
                    } else if (err.code === 'auth/web-storage-unsupported') {
                        errorMessage = "Votre navigateur ne prend pas en charge le stockage web nécessaire pour l'authentification. Veuillez essayer un autre navigateur ou activer les cookies.";
                    }
                }
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        } else {
            setError("Veuillez résoudre le reCAPTCHA avant d'envoyer le code.");
            setLoading(false);
        }
        return; 
    }
    
    // Si confirmationResult est déjà défini, on est dans la phase de confirmation du code
    if (!verificationCode || verificationCode.length !== 6) {
      setError("Veuillez entrer le code de vérification à 6 chiffres.");
      setLoading(false);
      return;
    }
    
    try {
      console.log("Confirmation du code SMS.");
      await confirmationResult.confirm(verificationCode);
      
      if (auth.currentUser) {
        await updateDoc(doc(db, 'users', auth.currentUser.uid), {
          isPhoneVerified: true,
        });
      }
      setStep(3); // Passe à l'étape de succès
    } catch (err) {
      console.error("Erreur de vérification SMS:", err);
      let errorMessage = "Code de vérification invalide ou expiré.";
      if (err instanceof FirebaseError) {
        if (err.code === 'auth/invalid-verification-code') {
          errorMessage = "Le code de vérification est incorrect. Veuillez réessayer.";
        } else if (err.code === 'auth/code-expired') {
          errorMessage = "Le code de vérification a expiré. Veuillez demander un nouveau code.";
        } else if (err.code === 'auth/too-many-requests') {
          errorMessage = "Trop de tentatives. Veuillez réessayer plus tard.";
        } else if (err.code === 'auth/missing-verification-code') {
          errorMessage = "Veuillez entrer un code de vérification.";
        } else if (err.code === 'auth/missing-verification-id') {
          errorMessage = "Identifiant de vérification manquant. Renvoyez le code.";
        } else {
          errorMessage = `Erreur de vérification SMS. (${err.code}). Veuillez réessayer.`;
        }
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDiscoverSpace = () => {
    router.push('/dashboard');
  };

  const handleResendPhoneCode = async () => {
    if (!formData.phone || !recaptchaContainerRef.current) { 
      setError("Erreur interne lors du renvoi. Veuillez rafraîchir la page ou vérifier vos paramètres.");
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);
    
    try {
        console.log("Tentative de renvoi du code SMS (via le bouton Renvoyer).");
        if (recaptchaVerifierRef.current) {
            recaptchaVerifierRef.current.clear();
            recaptchaVerifierRef.current = null; 
        }
        setMessage("Un nouveau reCAPTCHA a été chargé. Veuillez le résoudre, puis cliquez sur 'VALIDER' pour recevoir le SMS.");
        setIsRecaptchaResolved(false); 
        
    } catch (err) {
        console.error("Erreur lors du renvoi du code (catch):", err);
        let errorMessage = "Erreur lors du renvoi du code. Veuillez réessayer.";
        if (err instanceof FirebaseError) {
          switch (err.code) {
            case 'auth/quota-exceeded':
                errorMessage = "Trop de requêtes. Veuillez patienter avant de renvoyer un code.";
                break;
            case 'auth/missing-client-identifier':
                errorMessage = "Le reCAPTCHA est nécessaire pour cette action.";
                break;
            case 'auth/web-storage-unsupported':
                errorMessage = "Votre navigateur ne prend pas en charge le stockage web. Essayez un autre navigateur.";
                break;
            case 'auth/invalid-phone-number':
                errorMessage = "Le numéro de téléphone est invalide. Vérifiez le format (+237XXXXXXXXX).";
                break;
            default:
                errorMessage = `Échec du renvoi du code. (${err.code}). Veuillez vérifier votre numéro et réessayer.`;
          }
        }
        setError(errorMessage);
    } finally {
        setLoading(false);
    }
  };

  const handleResendEmailVerification = async () => {
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
        const user = auth.currentUser;
        if (user) {
            await sendEmailVerification(user);
            setMessage("Un nouvel email de vérification a été envoyé. Vérifiez votre boîte de réception.");
        } else {
            setError("Utilisateur non connecté. Impossible de renvoyer l'email de vérification.");
            // Si l'utilisateur n'est pas connecté ici, c'est une erreur de flux,
            // il devrait être connecté après l'étape 1.
            router.push('/login'); // Redirige vers la connexion si non connecté
        }
    } catch (err) {
        console.error("Erreur lors du renvoi de l'email de vérification:", err);
        setError("Échec du renvoi de l'email. Veuillez réessayer.");
    } finally {
        setLoading(false);
    }
  };

  const handleDigitChange = (index: number, value: string) => {
    const newCode = verificationCode.split('');
    if (value.length > 1) value = value[0];
    if (!/^\d*$/.test(value)) value = '';

    newCode[index] = value;
    setVerificationCode(newCode.join(''));

    if (value && index < 5) {
      const nextInput = document.getElementById(`code-input-${index + 1}`);
      if (nextInput) {
        (nextInput as HTMLInputElement).focus();
      }
    } else if (!value && index > 0) {
      const prevInput = document.getElementById(`code-input-${index - 1}`);
      if (prevInput) {
        (prevInput as HTMLInputElement).focus();
      }
    }
  };

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-lg text-white border border-purple-700 animate-fade-in-up">
      <h2 className="text-3xl font-extrabold text-center mb-6 text-purple-400">📝 INSCRIPTION GAMING.ZONE</h2>

      <div className="mb-6 flex justify-center space-x-2">
        {[1, 1.5, 2, 3].map((s) => ( // Ajusté les étapes pour la barre de progression
          <div
            key={s}
            className={`w-10 h-2 rounded-full ${
              s <= step ? 'bg-purple-500' : 'bg-gray-600'
            }`}
          ></div>
        ))}
      </div>

      {step === 1 && (
        <form onSubmit={(e) => { e.preventDefault(); handleRegisterAndSendEmailVerification(); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-1">Prénom</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
                placeholder="Jean"
                value={formData.firstName}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-1">Nom</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
                placeholder="Dupont"
                value={formData.lastName}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
              placeholder="votre.email@exemple.com"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">Téléphone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
              placeholder="+237 XXXXXXXXX"
              value={formData.phone}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
              placeholder="********"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-1">Confirmer le mot de passe</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:ring-purple-500 focus:border-purple-500 text-white placeholder-gray-400"
              placeholder="********"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {message && <p className="text-green-500 text-sm text-center">{message}</p>}
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 flex items-center justify-center"
            disabled={loading}
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              'INSCRIPTION →'
            )}
          </button>
        </form>
      )}

      {step === 1.5 && (
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-bold text-gray-100">📧 Vérification de l&apos;email</h3> {/* Correction: ' -> &apos; */}
          <p className="text-gray-300">
            Un email de vérification a été envoyé à <span className="font-bold">{formData.email}</span>.<br />
            Veuillez cliquer sur le lien dans cet email pour vérifier votre adresse et continuer.
          </p>
          <p className="text-sm text-gray-400">
            (Si vous ne le trouvez pas, vérifiez vos spams).
          </p>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {message && <p className="text-green-500 text-sm text-center">{message}</p>}
          <button
            onClick={handleResendEmailVerification}
            className="text-purple-400 hover:text-purple-300 underline mt-2"
            disabled={loading}
          >
            Pas reçu ? Renvoyer l&apos;email
          </button>
          <p className="text-sm text-gray-500 mt-4">
            Cette page se mettra à jour automatiquement une fois votre email vérifié.
          </p>
        </div>
      )}

      {step === 2 && (
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-bold text-gray-100">📱 Vérification SMS</h3>
          <p className="text-gray-300">Un code sera envoyé par SMS au <span className="font-bold">{formData.phone}</span></p>
          <div className="flex justify-center space-x-2 mt-4">
            {Array(6).fill(0).map((_, i) => (
                <input
                    key={i}
                    id={`code-input-${i}`}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]"
                    maxLength={1}
                    className="w-10 h-10 text-xl text-center bg-gray-700 border border-gray-600 rounded-md"
                    onChange={(e) => handleDigitChange(i, e.target.value)}
                    value={verificationCode[i] || ''}
                    disabled={loading}
                    onFocus={(e) => e.target.select()}
                />
            ))}
          </div>
          <p className="text-sm text-gray-400">
            {/* TODO: Add countdown timer */}
            Le code expire bientôt...
          </p>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {message && <p className="text-green-500 text-sm text-center">{message}</p>}
          
          <div id="recaptcha-container" ref={recaptchaContainerRef} className="mt-4 mb-4 flex justify-center"></div>

          <button
            onClick={handleResendPhoneCode}
            className="text-purple-400 hover:text-purple-300 underline mt-2"
            disabled={loading}
          >
            Pas reçu ? Renvoyer le code
          </button>
          <button
            onClick={handleVerifyPhoneCode}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 flex items-center justify-center mt-6"
            disabled={loading || !isRecaptchaResolved} 
          >
            VALIDER →
          </button>
        </div>
      )}
      
      {step === 3 && (
        <div className="text-center space-y-6">
          <h3 className="text-4xl font-extrabold text-green-400 animate-bounce">🎉 Compte créé avec succès !</h3>
          <p className="text-xl text-gray-100">Félicitations {formData.firstName} !</p>
          <p className="text-lg text-gray-300">
            Votre email et votre numéro de téléphone sont vérifiés.
          </p>
          <p className="text-lg text-gray-300">
            🎁 <span className="font-bold">100 points</span> de bienvenue offerts<br />
            💰 Profitez de <span className="font-bold">-20%</span> sur votre première session
          </p>
          <button
            onClick={handleDiscoverSpace}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 flex items-center justify-center mt-6"
          >
            DÉCOUVRIR MON ESPACE
          </button>
        </div>
      )}

      <p className="mt-6 text-center text-gray-300">
        Déjà un compte ?{' '}
        <Link href="/login" className="font-medium text-purple-400 hover:text-purple-300">
          Se connecter
        </Link>
      </p>
    </div>
  );
};

export default RegisterForm;