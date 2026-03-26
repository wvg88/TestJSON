const lottieFileInput = document.getElementById('lottieFile');
const lottieContainer = document.getElementById('lottieContainer');
let lottieInstance = null;

lottieFileInput.addEventListener('change', function(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const animationData = JSON.parse(e.target.result);
      if (lottieInstance) {
        lottieInstance.destroy();
      }
      lottieInstance = lottie.loadAnimation({
        container: lottieContainer,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData: animationData
      });
    } catch (err) {
      alert('Invalid Lottie JSON file.');
    }
  };
  reader.readAsText(file);
});
