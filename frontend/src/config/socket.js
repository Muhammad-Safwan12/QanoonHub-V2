export const getSocketServerUrl = () => {
    // Use environment variable if set
    if (process.env.REACT_APP_SOCKET_URL) {
      return process.env.REACT_APP_SOCKET_URL;
    }
    
    const hostname = window.location.hostname;
    const port = 9000;
    
    // Local development
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return `http://localhost:${port}`;
    }
    
    // Production - Note: Socket.IO requires a separate server on Vercel
    // For Vercel deployment, Socket.IO will not work with serverless functions
    // You'll need to deploy Socket.IO separately (Railway, Render, Heroku, etc.)
    if (window.location.protocol === 'https:') {
      // In production, return the same origin or a separate Socket.IO server
      // This will not work on Vercel - configure REACT_APP_SOCKET_URL instead
      return `${window.location.protocol}//${hostname}:${port}`;
    }
    
    return `http://${hostname}:${port}`;
  };