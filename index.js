function myCharacter(answers) {
  let total = 0;
  for (let i = 0; i < answers.length; i++) {
    switch (answers[i]) {
      case 'a':
        total +=
          i === 0 ? 20 : i === 1 || i === 4 ? 10 : i === 2 || i === 3 ? 5 : 0;
        break;
      case 'b':
        total +=
          i === 0 || i === 3 ? 10 : i === 1 ? 5 : i === 4 || i === 2 ? 20 : 0;
        break;
      case 'c':
        total +=
          i === 0 || i === 4 ? 5 : i === 1 || i === 3 ? 20 : i === 2 ? 10 : 0;
        break;
    }
  }
  switch (true) {
    case total >= 80 && total <= 100:
      return 'Cesur';
    case total >= 50 && total <= 79:
      return 'Düşünceli';
    case total >= 0 && total < 50:
      return 'Sevimli';
  }
}

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = myCharacter;
