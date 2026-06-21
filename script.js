const questions = [
  {
    text: 'Чем отличается компилятор от интерпретатора?',
    options: [
      'Компилятор работает построчно, а интерпретатор сразу переводит весь код.',
      'Интерпретатор работает только с определенным типом процессора в отличие от компилятора.',
      'Компилятор используется для небольших программ, а интерпретатор — для больших проектов.',
      'Компилятор переводит код за один раз, а интерпретатор выполняет его построчно',
      'Интерпретатор работает быстрее чем компилятор.'
    ],
    correct: 3
  },
  {
    text: 'Что такое транслятор?',
    options: [
      'программа, которая выполняет перевод программы, представленной на одном из языков программирования, в программу, написанную на другом языке.',
      'устройство отвечает за обработку и вывод графики на экран компьютера.',
      'программа, которая совершает оптимизацию настроек операционной системы и использование эффективного программного обеспечения.',
      'устройство, которое служит временным хранилищем данных, которые активно используются процессором.'
    ],
    correct: 0
  },
  {
    text: 'Какой язык НЕ относится к языкам высокого уровня?',
    options: [
      'JavaScript',
      'Python',
      'Delphi',
      'C++',
      'Assembler'
    ],
    correct: 4
  },
  {
    text: 'Перевод программ с языка высокого уровня на язык более низкого уровня обеспечивает программа -:',
    options: [
      'Коммутатор',
      'Маршрутизатор',
      'Компилятор',
      'Транзистор',
      'Терминатор'
    ],
    correct: 2
  },
  {
    text: 'Как называется язык программирования, который ориентирован на конкретный тип процессора и учитывает его особенности?',
    options: [
      'языком высокого уровня',
      'интерпретируемым языком',
      'низкоуровневым языком',
      'объектно-ориентированным языком',
      'процедурным языком'
    ],
    correct: 2
  },
  {
    text: 'Ассемблер это',
    options: [
      'Программа для компиляции языков высокого уровня',
      'Язык программирования низкого уровня',
      'Устройство для тестирования микросхем',
      'Графическая среда разработки',
      'Операционная система'
    ],
    correct: 1
  },
  {
    text: 'Интерпретатор это',
    options: [
      'Программа для сжатия данных',
      'Устройство для считывания штрихкодов',
      'Язык программирования для создания веб-сайтов',
      'Программа, выполняющая исходный код построчно без предварительной компиляции',
      'Программа для автоматического форматирования исходного кода'
    ],
    correct: 3
  },
  {
    text: 'Компилятор это',
    options: [
      'Программа, преобразующая исходный код в машинный код до выполнения',
      'Устройство для ввода информации в компьютер',
      'Сервис для хранения исходного кода',
      'Язык программирования для создания игр',
      'Программа для создания пользовательского интерфейса'
    ],
    correct: 0
  },
  {
    text: 'Алгоритм – это',
    options: [
      'Устройство для вычислений',
      'Случайная последовательность действий',
      'Набор команд для создания графики',
      'Чёткая последовательность шагов для решения задачи',
      'Язык программирования для автоматизации процессов'
    ],
    correct: 3
  },
  {
    text: 'Какие существуют способы описания алгоритмов?',
    options: [
      'с помощью цикла, структуры и ветвления.',
      'В виде таблицы истинности',
      'С помощью текста, псевдокода, блок-схем',
      'С помощью математических формул',
      'С помощью случайных чисел'
    ],
    correct: 2
  },
  {
    text: 'Какое назначение графического блока «Терминатор»?',
    options: [
      'Обозначает начало или конец алгоритма',
      'Обозначает условие для ветвления',
      'Показывает процесс выполнения действия',
      'Обозначает повторение цикла',
      'Используется для ввода данных'
    ],
    correct: 0
  },
  {
    text: 'Какое назначение графического блока «ромб»?',
    options: [
      'Обозначает начало или конец алгоритма',
      'Обозначает процесс или действие',
      'Обозначает условие, решение',
      'Обозначает ввод данных',
      'Обозначает повторение цикла'
    ],
    correct: 2
  },
  {
    text: 'Какое назначение графического блока «круг»?',
    options: [
      'Обозначает начало алгоритма',
      'Обозначает конец цикла',
      'Используется для обозначения ввода данных',
      'Обозначает соединение между различными частями блок-схемы',
      'Обозначает выполнение арифметической операции'
    ],
    correct: 3
  },
  {
    text: 'Какие основные виды алгоритмов существуют? Может быть более одного варианта ответов.',
    options: [
      'Разветвлённый',
      'Циклический',
      'Прямой',
      'Промежуточный',
      'Линейный'
    ],
    correct: [0, 1, 4],
    multiple: true
  },
  {
    text: 'К какому виду алгоритмов относится следующая последовательность действий?',
    condition: '1. Ввести число\n\n2. Если число больше нуля, вывести "Положительное", иначе — "Отрицательное"\n\n3. Конец',
    options: [
      'Линейный',
      'Циклический',
      'Разветвляющийся',
      'Рекурсивный',
      'Комбинированный'
    ],
    correct: 2
  },
  {
    text: 'К какому виду алгоритмов относится следующая последовательность действий?',
    condition: '1. Чистить картошку\n\n2. Пока не почищены все картофелины — повторять чистку\n\n3. Когда всё почищено — закончить работу',
    options: [
      'Линейный',
      'Разветвляющийся',
      'Циклический',
      'Параллельный',
      'Условный'
    ],
    correct: 2
  },
  {
    text: 'К какому виду алгоритмов относится следующая последовательность действий? (задача)',
    condition: '1. Проснуться\n\n2. Почистить зубы\n\n3. Позавтракать\n\n4. Одеться\n\n5. Выйти из дома',
    options: [
      'Разветвляющийся',
      'Циклический',
      'Линейный',
      'Рекурсивный',
      'Условный'
    ],
    correct: 2
  },
  {
    text: 'Что такое переменная?',
    options: [
      'Команда для вывода информации на экран',
      'Область памяти, предназначенная для хранения данных, которым присвоено имя',
      'Часть экрана, где отображаются результаты программы',
      'Инструкция для повторения блока кода',
      'Таблица, содержащая все возможные значения'
    ],
    correct: 1
  },
  {
    text: 'Как выглядит оператор присваивания в языке программирования?',
    options: [
      '==',
      ':=',
      '=',
      '!=',
      '=>'
    ],
    correct: 2
  },
  {
    text: 'Какие из приведенных ниже имен переменных недопустимы в Python? Может быть более одного варианта ответов.',
    options: [
      'name',
      '_value',
      '2number',
      'user_name',
      'while'
    ],
    correct: [2, 4],
    multiple: true
  },
  {
    text: 'Что такое конкатенация строк?',
    options: [
      'Удаление символов из строки',
      'Сравнение двух строк',
      'Преобразование строки в число',
      'Объединение двух или более строк в одну',
      'Разделение строки на символы'
    ],
    correct: 3
  },
  {
    text: 'На какие две основные группы делятся языки программирования?',
    options: [
      'Простые и сложные',
      'Текстовые и графические',
      'Статические и динамические',
      'Низкоуровневые и высокоуровневые',
      'Открытые и закрытые'
    ],
    correct: 3
  },
  {
    text: 'Что такое аргумент в программировании?',
    options: [
      'Переменная, объявленная вне функции',
      'Ошибка во время выполнения программы',
      'Данные, которые передаются функции при её вызове',
      'Комментарий внутри кода',
      'Название самой функции'
    ],
    correct: 2
  },
  {
    text: 'Что такое операнд в программировании?',
    options: [
      'Символ, обозначающий операцию',
      'Команда для вывода данных',
      'Часть выражения, к которой применяется операция',
      'Комментарий в программе',
      'Название переменной'
    ],
    correct: 2
  },
  {
    text: 'Какая команда используется в Python для вывода данных на экран?',
    options: [
      'input()',
      'write()',
      'echo',
      'print()',
      'display()'
    ],
    correct: 3
  },
  {
    text: 'Какой оператор позволяет проверить, что одна строка находится внутри другой строки?',
    options: [
      'abs()',
      '==',
      'in',
      'math()',
      'find()'
    ],
    correct: 2
  },
  {
    text: 'Какие существуют логические операторы в программировании?',
    options: [
      '+, -, *',
      '==, !=, >=',
      'and, or, not',
      'if, else, elif',
      'in, is, as'
    ],
    correct: 2
  },
  {
    text: 'Чему будет равно выражение: True and False согласно таблице истинности?',
    options: [
      'True',
      'False',
      'None',
      'Error',
      '0'
    ],
    correct: 1
  },
  {
    text: 'Чему будет равно выражение: False or True согласно таблице истинности?',
    options: [
      'True',
      'False',
      'None',
      'Error',
      '1'
    ],
    correct: 0
  },
  {
    text: 'Чему будет равно выражение: not True согласно таблице истинности?',
    options: [
      'True',
      'False',
      'None',
      'Error',
      'Undefined'
    ],
    correct: 1
  },
  {
    text: 'Параметр, который отвечает за разделение аргументов при выводе.',
    options: [
      'end',
      'abs',
      'sep',
      'for',
      'pow'
    ],
    correct: 2
  },
  {
    text: 'Как выглядит оператор возведения в степень в Python?',
    options: [
      '%',
      '**',
      '*',
      'pow',
      '//'
    ],
    correct: 1
  },
  {
    text: 'Как выглядит оператор деления с остатком Python?',
    options: [
      '**',
      '//',
      '%',
      '/',
      '#'
    ],
    correct: 2
  },
  {
    text: 'Как выглядит оператор целочисленного деления в Python?',
    options: [
      '**',
      '//',
      '%',
      '/',
      '#'
    ],
    correct: 1
  },
  {
    text: 'Как выглядит целочисленный тип данных в Python?',
    options: [
      'float',
      'input',
      'int',
      'str',
      'abs'
    ],
    correct: 2
  },
  {
    text: 'Какой тип данных используется для представления чисел с плавающей точкой в Python?',
    options: [
      'float',
      'input',
      'int',
      'str',
      'abs'
    ],
    correct: 0
  },
  {
    text: 'Какой оператор используется в Python для выполнения кода по условию?',
    options: [
      'for',
      'while',
      'if',
      'or',
      'print'
    ],
    correct: 2
  },
  {
    text: 'Зачем используются отступы в Python при написании кода?',
    options: [
      'Для улучшения читаемости, но не обязательны',
      'Чтобы отделить заголовки функций от их тела',
      'Для обозначения структуры кода и вложенности блоков',
      'Только для оформления комментариев',
      'Для выравнивания текста в редакторе'
    ],
    correct: 2
  },
  {
    text: 'Какой из следующих операторов используется для сравнения значений в Python?',
    options: [
      '=',
      '==',
      '!=',
      '<=>',
      ':='
    ],
    correct: 1
  },
  {
    text: 'Какие встроенные функции в Python используются для определения максимального и минимального значений? Может быть более одного варианта ответов.',
    options: [
      'max()',
      'maximum()',
      'minimum()',
      'min()',
      'maxx()',
      'minn()'
    ],
    correct: [0, 3],
    multiple: true
  },
  {
    text: 'Что делает встроенная функция abs() в Python?',
    options: [
      'Возвращает квадрат числа',
      'Округляет число до ближайшего целого',
      'Преобразует строку в число',
      'Возвращает модуль, абсолютное значение числа',
      'Делит число пополам'
    ],
    correct: 3
  },
  {
    text: 'Что делает встроенная функция str() в Python?',
    options: [
      'Преобразует строку в список',
      'Преобразует число в логическое значение',
      'Преобразует объект в строковое представление',
      'Проверяет, является ли значение строкой',
      'Удаляет пробелы из строки'
    ],
    correct: 2
  },
  {
    text: 'Что делает функция len() в Python?',
    options: [
      'Считает длину строки или списка',
      'Создаёт строку',
      'Преобразует число в строку',
      'Делит строку',
      'Удаляет пробелы'
    ],
    correct: 0
  },
  {
    text: 'Что делает оператор break внутри цикла?',
    options: [
      'Продолжает следующий шаг цикла',
      'Завершает выполнение всего скрипта',
      'Прерывает текущий цикл',
      'Пропускает одну итерацию',
      'Начинает новый цикл'
    ],
    correct: 2
  },
  {
    text: 'Что делает оператор continue внутри цикла?',
    options: [
      'Завершает цикл',
      'Пропускает текущую итерацию и переходит к следующей',
      'Повторяет текущую итерацию',
      'Выходит из программы',
      'Задает новую переменную'
    ],
    correct: 1
  },
  {
    text: 'Что будет выполнять функция range(5, 10)?',
    options: [
      'Создаёт список [5, 6, 7, 8, 9]',
      'Создаёт список [5, 6, 7, 8, 9, 10]',
      'Создаёт список [4,5, 6, 7, 8, 9, 10]',
      'Создаёт список [4, 5, 6, 7, 8, 9]',
      'Ошибка'
    ],
    correct: 0
  },
  {
    text: 'Как правильно задать шаг в функции range()?',
    options: [
      'range(0, 10, "2")',
      'range(0, 10, step=2)',
      'range(0, 10, -2)',
      'range(2)',
      'range(0, 10, 2)'
    ],
    correct: 4
  },
  {
    text: 'Модуль math – один из наиважнейших в Python. Этот модуль предоставляет обширный функционал для проведения вычислений с действительными числами. Для использования этих функций в начале программы необходимо подключить модуль, что делается специальной командой. Вопрос: Какими из перечисленных способов можно подключить модуль? Может быть более одного варианта ответов.',
    options: [
      'import math',
      'from math import *',
      'math import',
      'from mat import *',
      'from import math *'
    ],
    correct: [0, 1],
    multiple: true
  },
  {
    text: 'Какой приоритет выполнения имеют логические операторы?',
    options: [
      'Сначала выполняется not, затем or, и после and',
      'Сначала выполняется and, затем or, и после not',
      'Сначала выполняется or, затем not, и после and',
      'Сначала выполняется not, затем and, и после or',
      'Сначала выполняется or, затем and, и после not'
    ],
    correct: 3
  },
  {
    text: 'Чему будет равно выражение: not False согласно таблице истинности?',
    options: [
      'True',
      'False',
      'None',
      'Error',
      'Undefined'
    ],
    correct: 0
  }
];

let currentQuestion = 0;
const answers = questions.map((question) => (question.multiple ? [] : null));
let quizFinished = false;

const quizEl = document.getElementById('quiz');
const questionNavEl = document.getElementById('questionNav');
const resultEl = document.getElementById('result');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const finishBtn = document.getElementById('finishBtn');
const restartBtn = document.getElementById('restartBtn');

function resetAnswers() {
  return questions.map((question) => (question.multiple ? [] : null));
}

function isMultipleQuestion(question) {
  return Array.isArray(question.correct);
}

function isAnswerCorrect(question, answer) {
  if (isMultipleQuestion(question)) {
    if (!Array.isArray(answer)) return false;
    const correct = [...question.correct].sort((a, b) => a - b);
    const selected = [...answer].sort((a, b) => a - b);
    if (correct.length !== selected.length) return false;
    return correct.every((value, index) => value === selected[index]);
  }

  return answer === question.correct;
}

function toggleMultipleAnswer(questionIndex, optionIndex) {
  const current = Array.isArray(answers[questionIndex]) ? [...answers[questionIndex]] : [];
  const existingIndex = current.indexOf(optionIndex);

  if (existingIndex >= 0) {
    current.splice(existingIndex, 1);
  } else {
    current.push(optionIndex);
  }

  answers[questionIndex] = current;
}

function restartQuiz() {
  quizFinished = false;
  currentQuestion = 0;

  for (let index = 0; index < questions.length; index += 1) {
    answers[index] = questions[index].multiple ? [] : null;
  }

  resultEl.classList.add('hidden');
  resultEl.classList.remove('correct', 'wrong');
  resultEl.innerHTML = '';

  restartBtn.classList.add('hidden');

  prevBtn.disabled = false;
  nextBtn.disabled = false;
  finishBtn.disabled = false;

  renderQuestion();
}

function getQuestionAnswerState(questionIndex) {
  const question = questions[questionIndex];
  const userAnswer = answers[questionIndex];

  if (question.multiple) {
    if (!Array.isArray(userAnswer) || userAnswer.length === 0) {
      return 'unanswered';
    }

    return isAnswerCorrect(question, userAnswer) ? 'correct' : 'wrong';
  }

  if (userAnswer === null || userAnswer === undefined) {
    return 'unanswered';
  }

  return isAnswerCorrect(question, userAnswer) ? 'correct' : 'wrong';
}

function renderQuestionNav() {
  questionNavEl.innerHTML = questions
    .map((_, index) => {
      const classes = ['nav-question'];

      if (index === currentQuestion) {
        classes.push('current');
      }

      if (quizFinished) {
        const state = getQuestionAnswerState(index);

        if (state === 'correct') {
          classes.push('answered-correct');
        }

        if (state === 'wrong') {
          classes.push('answered-wrong');
        }
      }

      return `<button type="button" class="${classes.join(' ')}" data-index="${index}">${index + 1}</button>`;
    })
    .join('');

  questionNavEl.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      currentQuestion = Number(button.dataset.index);
      renderQuestion();
    });
  });
}

function getOptionClassName(question, userAnswer, optionIndex) {
  let className = 'option';

  if (quizFinished) {
    if (isMultipleQuestion(question)) {
      const correctOption = question.correct.includes(optionIndex);
      const selectedOption = Array.isArray(userAnswer) && userAnswer.includes(optionIndex);

      if (correctOption) {
        className += ' correct';
      }

      if (selectedOption && !correctOption) {
        className += ' wrong';
      }
    } else {
      const correctOption = optionIndex === question.correct;
      const selectedOption = userAnswer === optionIndex;

      if (correctOption) {
        className += ' correct';
      }

      if (selectedOption && !correctOption) {
        className += ' wrong';
      }
    }
  }

  if (!quizFinished) {
    let selected = false;

    if (question.multiple) {
      selected = Array.isArray(userAnswer) && userAnswer.includes(optionIndex);
    } else {
      selected = userAnswer === optionIndex;
    }

    if (selected) {
      className += ' selected';
    }
  }

  return className;
}

function renderQuestionContent() {
  const question = questions[currentQuestion];
  const userAnswer = answers[currentQuestion];
  const correct = isAnswerCorrect(question, userAnswer);

  quizEl.innerHTML = `
    <div class="question">
      <h2>${currentQuestion + 1}. ${question.text}</h2>
      ${question.condition ? `<div class="question-condition">${question.condition}</div>` : ''}
      ${question.multiple ? '<p>Можно выбрать несколько вариантов</p>' : ''}
      <div class="options">
        ${question.options
          .map((option, optionIndex) => {
            const className = getOptionClassName(question, userAnswer, optionIndex);

            return `
              <div class="${className}" data-index="${optionIndex}">
                ${option}
              </div>
            `;
          })
          .join('')}
      </div>
      ${quizFinished ? `<p class="question-status ${correct ? 'correct' : 'wrong'}">${correct ? 'Правильно' : 'Неправильно'}</p>` : ''}
    </div>
  `;

  if (!quizFinished) {
    document.querySelectorAll('.option').forEach((element) => {
      element.addEventListener('click', () => {
        const optionIndex = Number(element.dataset.index);

        if (question.multiple) {
          toggleMultipleAnswer(currentQuestion, optionIndex);
        } else {
          answers[currentQuestion] = optionIndex;
        }

        renderQuestionContent();
      });
    });
  }
}

function renderQuestion() {
  renderQuestionContent();
  renderQuestionNav();
  prevBtn.disabled = currentQuestion === 0;
  nextBtn.disabled = currentQuestion === questions.length - 1;
}

function showResult() {
  quizFinished = true;
  let correctCount = 0;

  for (let index = 0; index < questions.length; index += 1) {
    if (isAnswerCorrect(questions[index], answers[index])) {
      correctCount += 1;
    }
  }

  resultEl.classList.remove('hidden');
  resultEl.classList.remove('correct', 'wrong');
  resultEl.classList.add(correctCount === questions.length ? 'correct' : 'wrong');
  resultEl.innerHTML = `Результат: ${correctCount} из ${questions.length} правильных.`;

  restartBtn.classList.remove('hidden');

  renderQuestionContent();
  renderQuestionNav();
  prevBtn.disabled = true;
  nextBtn.disabled = true;
  finishBtn.disabled = true;
}

prevBtn.addEventListener('click', () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  }
});

finishBtn.addEventListener('click', showResult);
restartBtn.addEventListener('click', restartQuiz);

renderQuestionNav();
renderQuestion();