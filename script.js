let answer;
      let score = 10;
      let streak = 0;
      let level = 'easy';

      function randColor() {
        return {
          r: Math.floor(Math.random() * 256),
          g: Math.floor(Math.random() * 256),
          b: Math.floor(Math.random() * 256)
        };
      }

      function toCSS(c) {
        return `rgb(${c.r},${c.g},${c.b})`;
      }

      function updateUI() {
        document.getElementById('score').textContent = score;
        document.getElementById('level').textContent = level === 'easy' ? 'Easy' : 'Hard';
      }

      function showPopup(msg) {
        document.getElementById('popup-msg').textContent = msg;
        document.getElementById('popup').style.display = 'flex';
      }

      function restartGame() {
        score = 10;
        streak = 0;
        level = 'easy';
        document.getElementById('popup').style.display = 'none';
        updateUI();
        newGame();
      }

      function newGame() {
        answer = randColor();

        console.log('სწორი პასუხი:', toCSS(answer), answer);

        const count = level === 'easy' ? 3 : 6;
        const colors = [answer];
        while (colors.length < count) colors.push(randColor());
        colors.sort(() => Math.random() - 0.5);
        const answerIndex = colors.findIndex(c => toCSS(c) === toCSS(answer))+1
        console.log(`სწორი პასუხი: ${answerIndex}-ე ყუთი (${toCSS(answer)})`)

        document.getElementById('rgb').textContent = toCSS(answer);
        document.getElementById('msg').textContent = '';

        const grid = document.getElementById('grid');
        grid.textContent = '';

        colors.forEach(color => {
          const box = document.createElement('div');
          box.className = 'box';
          box.style.backgroundColor = toCSS(color);

          box.addEventListener('click', function () {
            if (toCSS(color) === toCSS(answer)) {
              score += 5;
              streak++;
              document.getElementById('msg').textContent = 'სწორია!';

              if (level === 'Hard' && streak >= 5) {
                updateUI();
                showPopup('გაიმარჯვე!\nHard-ზე 5-ჯერ სწორად გამოიცანი!');
                return;
              }

              if (level === 'easy' && streak >= 3) {
                level = 'hard';
                streak = 0;
                document.getElementById('msg').textContent = '⬆ Hard დონეზე გადახვედი!';
              }

            } else {
              score -= 10;
              streak--;
              document.getElementById('msg').textContent = 'თავიდან სცადე';
              box.style.opacity = '0.25';
              box.style.pointerEvents = 'none';

              if (score <= 0) {
                score = 0;
                updateUI();
                showPopup(' წააგე!');
                return;
              }
            }

            updateUI();
            setTimeout(newGame, 1000);
          });

          grid.appendChild(box);
        });
      }

      newGame();
      updateUI();