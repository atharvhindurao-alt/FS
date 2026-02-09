function requireAuth(callback) {
    firebase.auth().onAuthStateChanged(user => {
      if (!user) {
        window.location.href = 'login.html';
      } else {
        callback(user);
      }
    });
  }
  