<script>
  document.querySelectorAll('#startBtn, #footerQuiz').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      window.location.href = 'quiz.html';
    });
  });
</script>