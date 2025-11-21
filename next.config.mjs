/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true, // Laissez ceci si vous le souhaitez, ou mettez false
  compiler: {
    reactRemoveProperties: false, // Laissez ceci tel quel ou supprimez si absent
  },
  // >>> AJOUTEZ CECI <<<
  // Désactive Fast Refresh pendant le débogage critique du reCAPTCHA
  // N'oubliez pas de le retirer une fois que c'est résolu.
  experimental: {
    reactRoot: true, // Ou false selon votre configuration actuelle
    // Cette ligne désactive Fast Refresh.
    // COMmentez-la ou supprimez-la APRÈS avoir résolu le problème.
    disableOptimizedReactHook: true, 
  },
};

export default nextConfig;