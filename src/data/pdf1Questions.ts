import { ExamQuestion } from '../types/exam';

export const PDF1_QUESTIONS: ExamQuestion[] = [
  {
    id: 'p1-q1',
    sourceLabel: 'File 1 · Q1',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output of the following C++ code?',
    code: `int a = 7, b = 5;
cout << a / b << " " << a % b << " " << a * b - a / b;`,
    correctAnswers: ['1 2 34'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'قسمة عددين صحيحين (7 / 5) تعطي 1، وباقي القسمة (7 % 5) يعطي 2. تذكّر أن الضرب والقسمة تسبق الطرح.',
    explanation: '7/5 = 1 (قسمة صحيحة)، و 7%5 = 2، و 7*5 - 1 = 34.',
  },
  {
    id: 'p1-q2',
    sourceLabel: 'File 1 · Q2',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output? (Watch operator precedence)',
    code: `cout << 3 * 7 - 6 + 2 * 5 / 4 + 6;`,
    correctAnswers: ['23'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'احسب الضرب والقسمة من اليسار إلى اليمين أولاً: (3*7) و (2*5/4) ثم نفّذ الطرح والجمع من اليسار.',
    explanation: '3*7=21 → 21-6=15 → 2*5/4 = 10/4 = 2 (قسمة صحيحة) → 15+2=17 → 17+6=23.',
  },
  {
    id: 'p1-q3',
    sourceLabel: 'File 1 · Q3',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output of the following C++ code?',
    code: `double d = 7 / 2;
cout << d << " " << 7 / 2.0 << " " << static_cast<int>(9.99);`,
    correctAnswers: ['3 3.5 9'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: '7 / 2 قسمة int على int قبل التخزين في double، بينما 7 / 2.0 فيها double، و static_cast<int> يقطع الكسر بدون تقريب.',
    explanation: '7/2 قسمة صحيحة = 3 فتتخزن 3 بالمتغير d؛ 7/2.0 = 3.5؛ والـ cast إلى int يقطع الكسر = 9.',
  },
  {
    id: 'p1-q4',
    sourceLabel: 'File 1 · Q4',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output of the following C++ code?',
    code: `int n1, n2, n3;
n1 = n2 = n3 = 5;
n1 += 2;
n2 *= 3;
n3 %= 3;
cout << n1 << " " << n2 << " " << n3;`,
    correctAnswers: ['7 15 2'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'كل المتغيرات تبدأ بالقيمة 5، ثم تتعدل القيم بشكل مستقل بعمليات += و *= و %=.',
    explanation: 'الكل يبدأ 5: n1 = 5+2 = 7، n2 = 5*3 = 15، n3 = 5%3 = 2.',
  },
  {
    id: 'p1-q5',
    sourceLabel: 'File 1 · Q5',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output of the following C++ code?',
    code: `char c = 'A';
c = c + 2;
cout << c << " " << c + 1;`,
    correctAnswers: ['C 68'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: "قيمة 'A' هي 65. المتغير c نوعه char فينطبع كحرف، أما c + 1 فنوعه int فينطبع كرقم ASCII.",
    explanation: "'A' = 65، بعد +2 صار 'C' (67). أما c+1 فنتيجتها int فتُطبع 68 وليس حرفاً.",
  },
  {
    id: 'p1-q6',
    sourceLabel: 'File 1 · Q6',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (Each cout on its own line)',
    code: `int x = 5;
cout << x++ << endl;
cout << ++x << endl;
cout << x-- << endl;
cout << x << endl;`,
    correctAnswers: ['5\n7\n7\n6'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'x++ يطبع القيمة الحالية ثم يزيدها بـ 1، أما ++x فيزيدها أولاً ثم يطبع القيمة الجديدة.',
    explanation: 'x++ يطبع 5 ثم تصبح x=6؛ ++x يجعلها 7 ويطبع 7؛ x-- يطبع 7 ثم تصبح x=6؛ آخر سطر يطبع 6.',
  },
  {
    id: 'p1-q7',
    sourceLabel: 'File 1 · Q7',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch3 · Input/Output',
    prompt: 'What is the Output if the input is: R 1 (letter R, space, digit 1)?',
    code: `char ch1, ch2, ch3;
ch1 = cin.get();
ch2 = cin.get();
ch3 = cin.get();
cout << ch1 << "|" << ch2 << "|" << ch3;`,
    correctAnswers: ['R| |1'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'الدالة المدمجة cin.get() تقرأ المسافة (space) كحرف عادي تماماً دون تخطيها.',
    explanation: "cin.get() يقرأ المسافة كحرف عادي، فـ ch1='R' و ch2=' ' و ch3='1'.",
  },
  {
    id: 'p1-q8',
    sourceLabel: 'File 1 · Q8',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch3 · Input/Output',
    prompt: 'What is the Output if the input is: 12 8.5 ?',
    code: `int i, j;
char ch;
cin >> i >> j >> ch;
cout << i << " " << j << " " << ch;`,
    correctAnswers: ['12 8 .'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'المتغير j نوعه int فلا يقرأ الفاصلة العشرية "."، بل يأخذها المتغير ch الذي يليه.',
    explanation: "j من نوع int فيقرأ 8 ويتوقف عند النقطة، والنقطة '.' تذهب إلى ch.",
  },
  {
    id: 'p1-q9',
    sourceLabel: 'File 1 · Q9',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch3 · Input/Output',
    prompt: 'What is the Output of the following C++ code?',
    code: `cout << "He ";
cout << "There";
cout << "Hi" << endl;
cout << "There" << endl;`,
    correctAnswers: ['He ThereHi\nThere'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'لاحظ أن cout الثانية لا تحتوي على endl أو مسافة بعد "There"، فتلتصق بها "Hi".',
    explanation: 'لا يوجد endl بعد There الأولى، فكلمة Hi تنطبع ملصوقة فيها على السطر الأول.',
  },
  {
    id: 'p1-q10',
    sourceLabel: 'File 1 · Q10',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch3 · Input/Output',
    prompt: 'What is the Output of the following C++ code?',
    code: `cout << "Welcome\\nto\\n\\nC++!\\n";`,
    correctAnswers: ['Welcome\nto\n\nC++!'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'وجود \\n\\n متتاليتين يعني سطر فارغ بين الكلمتين.',
    explanation: 'كل \\n ينتقل لسطر جديد، و \\n\\n يصنعان سطراً فارغاً بين to و C++!.',
  },
  {
    id: 'p1-q11',
    sourceLabel: 'File 1 · Q11',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output of the following C++ code?',
    code: `int x = 5;
if (x = 0)
    cout << "A";
else
    cout << "B";
cout << x;`,
    correctAnswers: ['B0'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'x = 0 داخل شرط if هي عملية تعيين وليس مقارنة ==، وقيمة 0 تعني false.',
    explanation: 'x = 0 تعيين وليس مقارنة، والقيمة 0 معناها false فينفذ else ويطبع B، وقيمة x صارت 0.',
  },
  {
    id: 'p1-q12',
    sourceLabel: 'File 1 · Q12',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output of the following C++ code?',
    code: `int a = 5, b = 3;
if (a > 3)
    if (b > 5)
        cout << "X";
    else
        cout << "Y";
cout << "Z";`,
    correctAnswers: ['YZ'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'else تتبع أقرب if داخلية (b > 5)، أما جملة Z فتقع خارج الـ if بالكامل.',
    explanation: 'else تتبع أقرب if (الداخلي b>5). a>3 صح و b>5 غلط ← يطبع Y، و Z خارج الـ if فتُطبع دائماً.',
  },
  {
    id: 'p1-q13',
    sourceLabel: 'File 1 · Q13',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output of the following C++ code?',
    code: `int g = 2;
switch (g) {
    case 1: cout << "A";
    case 2: cout << "B";
    case 3: cout << "C"; break;
    case 4: cout << "D";
    default: cout << "E";
}`,
    correctAnswers: ['BC'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'لا توجد break في case 2، لذلك يكمل التنفيذ إلى case 3 قبل أن يتوقف.',
    explanation: 'دخل case 2 فطبع B، وبدون break أكمل إلى case 3 فطبع C، وبعدها break أوقفت التنفيذ.',
  },
  {
    id: 'p1-q14',
    sourceLabel: 'File 1 · Q14',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (Short-circuit evaluation)',
    code: `int x = 3, y = 0;
bool r1 = (x < 5) && (++y > 0);
bool r2 = (x > 5) || (++y > 0);
bool r3 = (x > 5) && (++y > 0);
cout << y << r1 << r2 << r3;`,
    correctAnswers: ['2110'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'عندما يكون يسار && خطأ أو يسار || صح، لا يتم تقييم الطرف الأيمن (++y).',
    explanation: 'r1: الأول صح فيقيّم الثاني y=1. r2: الأول غلط فيقيّم الثاني y=2. r3: الأول غلط فيتوقف && ولا يزيد y. النتيجة y=2, r1=1, r2=1, r3=0.',
  },
  {
    id: 'p1-q15',
    sourceLabel: 'File 1 · Q15',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (Comparing strings and chars)',
    code: `string a = "Hello", b = "Bill", c = "Big";
cout << (a < "Hi") << (b < c) << ('R' > 'T');`,
    correctAnswers: ['100'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'المقارنة تتم حرفاً بحرف من اليسار حسب الترتيب الأبجدي (ASCII): هل "Bill" أصغر من "Big"؟',
    explanation: "Hello < Hi تعطي 1 لأن 'e' < 'i'. أما Bill < Big فتعطي 0 لأن 'l' > 'g'. و 'R' > 'T' تعطي 0.",
  },
  {
    id: 'p1-q16',
    sourceLabel: 'File 1 · Q16',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (Associativity + Ternary)',
    code: `int num = 20;
if (0 <= num <= 10)
    cout << "In";
else
    cout << "Out";
cout << " " << (num % 2 == 0 ? "even" : "odd");`,
    correctAnswers: ['In even'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: '0 <= num <= 10 لا تعني محصور بين 0 و 10! في C++ تُحسب (0 <= 20) أولاً ونتيجتها 1، ثم يُقارن 1 <= 10.',
    explanation: '(0<=20) = 1 وبعدين 1<=10 صح ← In (خطأ منطقي مشهور). و 20%2==0 صح ← even.',
  },
  {
    id: 'p1-q23',
    sourceLabel: 'File 1 · Q23',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (Pay attention to spaces after every number)',
    code: `for (int i = 1; i <= 5; i++)
    cout << i * i << " ";`,
    correctAnswers: ['1 4 9 16 25 '],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'تُطبع مسافة بعد كل رقم من 1 إلى 25 — لا تنسَ المسافة في نهاية السطر!',
    explanation: 'مربعات الأرقام من 1 إلى 5، وبعد كل رقم مسافة (حتى بعد آخر رقم 25).',
  },
  {
    id: 'p1-q24',
    sourceLabel: 'File 1 · Q24',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output of the following C++ code?',
    code: `for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++)
        cout << j;
    cout << endl;
}`,
    correctAnswers: ['1\n12\n123\n1234'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'في كل سطر i تطبع الحلقة الداخلية الأرقام من 1 إلى i بدون مسافات بينها.',
    explanation: 'الحلقة الداخلية تطبع j من 1 لحد i بدون مسافات، وبعدها سطر جديد.',
  },
  {
    id: 'p1-q25',
    sourceLabel: 'File 1 · Q25',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (Watch the leading spaces on each line)',
    code: `for (int i = 4; i >= 1; i--) {
    for (int s = 1; s <= 4 - i; s++)
        cout << " ";
    for (int j = 1; j <= i; j++)
        cout << "*";
    cout << endl;
}`,
    correctAnswers: ['****\n ***\n  **\n   *'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'عدد المسافات قبل النجوم هو 4 - i (السطر الأول 0 مسافات، الثاني 1، الثالث 2، الرابع 3).',
    explanation: 'عدد المسافات = 4 - i (0، 1، 2، 3) وعدد النجوم = i (4، 3، 2، 1).',
  },
  {
    id: 'p1-q26',
    sourceLabel: 'File 1 · Q26',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output of the following C++ code?',
    code: `for (int i = 10; i > 0; i -= 3)
    cout << i << ",";`,
    correctAnswers: ['10,7,4,1,'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'القيم هي 10، 7، 4، 1 وبعد كل منها فاصلة مباشرة (حتى بعد 1).',
    explanation: 'i = 10، 7، 4، 1 ثم -2 فيتوقف. وبعد كل رقم فاصلة (حتى بعد آخر رقم).',
  },
  {
    id: 'p1-q27',
    sourceLabel: 'File 1 · Q27',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (continue / break)',
    code: `for (int i = 1; i <= 3; i++)
    for (int j = 1; j <= 3; j++) {
        if (j == 2) continue;
        if (i == 3) break;
        cout << i << j << " ";
    }`,
    correctAnswers: ['11 13 21 23 '],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'continue تتخطى j==2 فقط، و break عند i==3 تكسر الحلقة الداخلية. انتبه للمسافة بعد 23.',
    explanation: 'continue يتخطى j=2. لما i=3 يعمل break للحلقة الداخلية عند أول j فما يطبع شي. الناتج: 11 13 21 23 .',
  },
  {
    id: 'p1-q28',
    sourceLabel: 'File 1 · Q28',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (while loop)',
    code: `int n = 2547, s = 0;
while (n > 0) {
    s += n % 10;
    n /= 10;
}
cout << s << " " << n;`,
    correctAnswers: ['18 0'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'تجمع الحلقة خانات الرقم 2547 وتنتهي عندما يصبح n يساوي 0.',
    explanation: 'مجموع الأرقام 7+4+5+2 = 18، والحلقة تتوقف عندما تصير n تساوي 0.',
  },
  {
    id: 'p1-q29',
    sourceLabel: 'File 1 · Q29',
    type: 'multiple-choice',
    section: 'True / False',
    topic: 'Ch2 · Basics of C++',
    prompt: 'The following statement is a valid (legal) variable declaration:',
    code: `int 40Hours;`,
    options: [
      { id: 'true', label: 'a.', value: 'True (صح)' },
      { id: 'false', label: 'b.', value: 'False (غلط)' },
    ],
    correctOptionId: 'false',
    hint: 'راجع شروط تسمية المتغيرات (Identifiers): هل يجوز أن يبدأ اسم المتغير برقم؟',
    explanation: 'غلط: الـ identifier لا يجوز أن يبدأ برقم.',
  },
  {
    id: 'p1-q30',
    sourceLabel: 'File 1 · Q30',
    type: 'multiple-choice',
    section: 'True / False',
    topic: 'Ch2 · Basics of C++',
    prompt: 'After executing the following line, the value of x is 3.5:',
    code: `int x = 7 / 2;`,
    options: [
      { id: 'true', label: 'a.', value: 'True (صح)' },
      { id: 'false', label: 'b.', value: 'False (غلط)' },
    ],
    correctOptionId: 'false',
    hint: 'نوع المتغير x هو int وليس double، كما أن 7 / 2 قسمة أعداد صحيحة.',
    explanation: 'غلط: 7/2 قسمة صحيحة = 3، والـ int لا يخزّن كسوراً.',
  },
  {
    id: 'p1-q31',
    sourceLabel: 'File 1 · Q31',
    type: 'multiple-choice',
    section: 'True / False',
    topic: 'Ch4 · Selection',
    prompt: 'The following code produces a Syntax Error:',
    code: `int x = 3;
if (x = 5)
    cout << "five";`,
    options: [
      { id: 'true', label: 'a.', value: 'True (صح)' },
      { id: 'false', label: 'b.', value: 'False (غلط)' },
    ],
    correctOptionId: 'false',
    hint: 'فرّق بين خطأ القواعد (Syntax Error) والخطأ المنطقي (Logical Error).',
    explanation: 'غلط: يتكمبل عادي بدون Syntax Error، لكنه خطأ منطقي لأن = تعيين وليس مقارنة ويطبع five دائماً.',
  },
  {
    id: 'p1-q32',
    sourceLabel: 'File 1 · Q32',
    type: 'multiple-choice',
    section: 'True / False',
    topic: 'Ch5 · Repetition',
    prompt: 'The following code prints 10:',
    code: `int i = 10;
do {
    cout << i;
} while (i < 5);`,
    options: [
      { id: 'true', label: 'a.', value: 'True (صح)' },
      { id: 'false', label: 'b.', value: 'False (غلط)' },
    ],
    correctOptionId: 'true',
    hint: 'في جملة do...while، متى يتم فحص الشرط: قبل التنفيذ أم بعد المرة الأولى؟',
    explanation: 'صح: الـ do...while تنفذ الجسم مرة واحدة على الأقل قبل فحص الشرط.',
  },
  {
    id: 'p1-q34',
    sourceLabel: 'File 1 · Q34',
    type: 'multiple-choice',
    section: 'True / False',
    topic: 'Ch2 · Basics of C++',
    prompt: 'The following code compiles without any error:',
    code: `const int MAX = 10;
MAX = 20;`,
    options: [
      { id: 'true', label: 'a.', value: 'True (صح)' },
      { id: 'false', label: 'b.', value: 'False (غلط)' },
    ],
    correctOptionId: 'false',
    hint: 'الكلمة المفتاحية const تعني ثابتاً (Constant).',
    explanation: 'غلط: الـ constant لا يجوز تغيير قيمته بعد التعريف (compile error).',
  },
  {
    id: 'p1-q35',
    sourceLabel: 'File 1 · Q35',
    type: 'multiple-choice',
    section: 'True / False',
    topic: 'Ch4 · Selection',
    prompt: 'The following code prints 1:',
    code: `cout << (5 > 3 > 1);`,
    options: [
      { id: 'true', label: 'a.', value: 'True (صح)' },
      { id: 'false', label: 'b.', value: 'False (غلط)' },
    ],
    correctOptionId: 'false',
    hint: 'احسب (5 > 3) أولاً وهي 1، ثم قارن الناتج مع 1: هل 1 > 1؟',
    explanation: 'غلط: (5 > 3) = 1 وبعدين (1 > 1) غلط ← يطبع 0.',
  },
  {
    id: 'p1-q36',
    sourceLabel: 'File 1 · Q36',
    type: 'multiple-choice',
    section: 'True / False',
    topic: 'Ch4 · Selection',
    prompt: 'The following code prints Five:',
    code: `int num = 3;
if (num == 5);
    cout << "Five";`,
    options: [
      { id: 'true', label: 'a.', value: 'True (صح)' },
      { id: 'false', label: 'b.', value: 'False (غلط)' },
    ],
    correctOptionId: 'true',
    hint: 'انتبه للفاصلة المنقوطة (;) الموجودة مباشرة بعد شرط if.',
    explanation: 'صح: الفاصلة المنقوطة بعد الـ if تعتبرها جملة فاضية، فـ cout تنفذ دائماً.',
  },
  {
    id: 'p1-q37',
    sourceLabel: 'File 1 · Q37',
    type: 'multiple-choice',
    section: 'Choose the Code',
    topic: 'Ch5 · Repetition',
    prompt: 'Which code produces the following Output? (␣ = space)',
    expectedPreview: '1␣2␣3␣4␣5␣',
    options: [
      {
        id: 'a',
        label: 'a.',
        isCode: true,
        value: `for (int i = 1; i < 5; i++)\n    cout << i << " ";`,
      },
      {
        id: 'b',
        label: 'b.',
        isCode: true,
        value: `for (int i = 1; i <= 5; i++)\n    cout << i << " ";`,
      },
      {
        id: 'c',
        label: 'c.',
        isCode: true,
        value: `for (int i = 0; i <= 5; i++)\n    cout << i << " ";`,
      },
    ],
    correctOptionId: 'b',
    hint: 'تأكد من قيمة البداية (1) وشرط التوقف (شامل 5).',
    explanation: 'a تتوقف عند 4، و c تبدأ من 0. الصح b.',
  },
  {
    id: 'p1-q38',
    sourceLabel: 'File 1 · Q38',
    type: 'multiple-choice',
    section: 'Choose the Code',
    topic: 'Ch5 · Repetition',
    prompt: 'Which code produces the following Output?',
    expectedPreview: `*\n**\n***`,
    options: [
      {
        id: 'a',
        label: 'a.',
        isCode: true,
        value: `for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++)\n        cout << "*";\n    cout << endl;\n}`,
      },
      {
        id: 'b',
        label: 'b.',
        isCode: true,
        value: `for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++)\n        cout << "*";\n    cout << endl;\n}`,
      },
      {
        id: 'c',
        label: 'c.',
        isCode: true,
        value: `for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++)\n        cout << "*";\n}`,
      },
    ],
    correctOptionId: 'b',
    hint: 'عدد النجوم في كل سطر يعتمد على رقم السطر i، ويجب الانتقال لسطر جديد بعد كل صف.',
    explanation: 'a تطبع 3 نجوم في كل سطر، و c تطبع النجوم كلها بسطر واحد لأنها بلا endl. الصح b.',
  },
  {
    id: 'p1-q39',
    sourceLabel: 'File 1 · Q39',
    type: 'multiple-choice',
    section: 'Choose the Code',
    topic: 'Ch5 · Repetition',
    prompt: 'Which code produces the following Output? (␣ = space)',
    expectedPreview: '5␣3␣1␣',
    options: [
      {
        id: 'a',
        label: 'a.',
        isCode: true,
        value: `for (int i = 5; i > 0; i -= 2)\n    cout << i << " ";`,
      },
      {
        id: 'b',
        label: 'b.',
        isCode: true,
        value: `for (int i = 5; i >= 0; i--)\n    cout << i << " ";`,
      },
      {
        id: 'c',
        label: 'c.',
        isCode: true,
        value: `for (int i = 5; i > 0; i--)\n    cout << i << " ";`,
      },
    ],
    correctOptionId: 'a',
    hint: 'الأرقام تتناقص بمقدار 2 في كل خطوة.',
    explanation: 'لازم ينقص 2 كل مرة (i -= 2). الصح a.',
  },
  {
    id: 'p1-q40',
    sourceLabel: 'File 1 · Q40',
    type: 'multiple-choice',
    section: 'Choose the Code',
    topic: 'Ch4 · Selection',
    prompt: 'Assuming int score = 85; at the start of main(), which code prints only B?',
    expectedPreview: 'B',
    options: [
      {
        id: 'a',
        label: 'a.',
        isCode: true,
        value: `if (score >= 90) cout << "A";\nelse if (score >= 80) cout << "B";\nelse cout << "C";`,
      },
      {
        id: 'b',
        label: 'b.',
        isCode: true,
        value: `if (score >= 90) cout << "A";\nif (score >= 80) cout << "B";\nif (score >= 70) cout << "C";`,
      },
      {
        id: 'c',
        label: 'c.',
        isCode: true,
        value: `if (score >= 70) cout << "C";\nelse if (score >= 80) cout << "B";`,
      },
    ],
    correctOptionId: 'a',
    hint: 'في الجمل المتتالية بدون else if (مثل b) قد يتنفذ أكثر من شرط؛ وفي c يتحقق الشرط الأول >= 70 أولاً.',
    explanation: 'b تطبع BC لأنها جمل if مستقلة، و c تطبع C لأن الشرط الأول يتحقق. الصح a.',
  },
  {
    id: 'p1-q42',
    sourceLabel: 'File 1 · Q42',
    type: 'multiple-choice',
    section: 'Choose the Code',
    topic: 'Ch5 · Repetition',
    prompt: 'Assuming int n = 10; at the start of main(), which code prints 10?',
    expectedPreview: '10',
    options: [
      {
        id: 'a',
        label: 'a.',
        isCode: true,
        value: `while (n < 5) {\n    cout << n;\n    n++;\n}`,
      },
      {
        id: 'b',
        label: 'b.',
        isCode: true,
        value: `do {\n    cout << n;\n    n++;\n} while (n < 5);`,
      },
      {
        id: 'c',
        label: 'c.',
        isCode: true,
        value: `do {\n    n++;\n    cout << n;\n} while (n < 5);`,
      },
    ],
    correctOptionId: 'b',
    hint: 'الشرط n < 5 خاطئ عندما n = 10، لذا نحتاج do...while تطبع قبل الزيادة n++.',
    explanation: 'a لا تنفذ ولا مرة، و c تزيد n قبل الطباعة فتطبع 11. الصح b.',
  },
  {
    id: 'p1-q43',
    sourceLabel: 'File 1 · Q43',
    type: 'drag-drop',
    section: 'Drag & Drop',
    topic: 'Ch5 · Repetition',
    prompt: 'Drag and drop to complete the C++ code.',
    instruction:
      'Drag the right items from the Word Bank so the code prints the sum from 1 to n (Result: 15):',
    codeTemplate: `int n = 5, sum = ___BLANK_0___;
for (int i = 1; ___BLANK_1___; ___BLANK_2___)
    ___BLANK_3___;
cout << sum;`,
    options: [
      { id: '1', label: '1.', value: '0' },
      { id: '2', label: '2.', value: '1' },
      { id: '3', label: '3.', value: 'i <= n' },
      { id: '4', label: '4.', value: 'i < n' },
      { id: '5', label: '5.', value: 'i++' },
      { id: '6', label: '6.', value: 'i--' },
      { id: '7', label: '7.', value: 'sum += i' },
      { id: '8', label: '8.', value: 'sum = i' },
    ],
    correctBlanks: ['0', 'i <= n', 'i++', 'sum += i'],
    hint: 'يجب تهيئة sum بـ 0، وشرط الحلقة يشمل n (i <= n)، ثم إضافة i إلى sum.',
    explanation: 'sum لازم يبدأ 0، الشرط i <= n عشان يدخل 5، i++ للتحديث، و sum += i للتجميع.',
  },
  {
    id: 'p1-q44',
    sourceLabel: 'File 1 · Q44',
    type: 'drag-drop',
    section: 'Drag & Drop',
    topic: 'Ch4 · Selection',
    prompt: 'Drag and drop to complete the C++ code.',
    instruction: 'Drag the items into the blanks so the code prints only Good:',
    codeTemplate: `char g = 'B';
switch (___BLANK_0___) {
    case 'A': cout << "Excellent"; ___BLANK_1___;
    case 'B': cout << "Good"; ___BLANK_2___;
    ___BLANK_3___: cout << "Try again";
}`,
    options: [
      { id: '1', label: '1.', value: 'g' },
      { id: '2', label: '2.', value: "'B'" },
      { id: '3', label: '3.', value: 'break' },
      { id: '4', label: '4.', value: 'continue' },
      { id: '5', label: '5.', value: 'default' },
      { id: '6', label: '6.', value: 'else' },
    ],
    correctBlanks: ['g', 'break', 'break', 'default'],
    hint: 'switch يأخذ المتغير g، وكل case يحتاج break لمنع الـ fall-through، وآخر حالة هي default.',
    explanation: "الـ switch بياخد المتغير g، وكل case لازم break عشان ما يكمل، وآخر حالة default.",
  },
  {
    id: 'p1-q47',
    sourceLabel: 'File 1 · Q47',
    type: 'match-table',
    section: 'Drag & Drop',
    topic: 'Ch2 · Basics of C++ (Built-in floor)',
    prompt: 'Drag the correct Output for each statement:',
    instruction: 'Match each C++ statement with its exact output from the Word Bank:',
    wordBank: ['0', '1', '1.4', '2', '-10', '-9'],
    rows: [
      { id: 'r1', expression: 'cout << 7 / 5;', correctValue: '1' },
      { id: 'r2', expression: 'cout << 7 % 5;', correctValue: '2' },
      { id: 'r3', expression: 'cout << 7 / 5.0;', correctValue: '1.4' },
      { id: 'r4', expression: 'cout << floor(-9.8);', correctValue: '-10' },
      { id: 'r5', expression: 'cout << (5 > 3 && 2 > 8);', correctValue: '0' },
    ],
    hint: 'الدالة المدمجة floor(-9.8) تقرّب للأسفل (نحو السالب الأكبر قيمة مطلقة أي -10).',
    explanation: '7/5=1 (صحيحة)، 7%5=2، 7/5.0=1.4، floor(-9.8) يقرّب للأسفل = -10، والتعبير المنطقي غلط = 0.',
  },
  {
    id: 'p1-q48',
    sourceLabel: 'File 1 · Q48',
    type: 'match-table',
    section: 'Drag & Drop',
    topic: 'Ch5 · Repetition',
    prompt: 'Given x = 5 before each line independently, drag the resulting value of x:',
    instruction: 'Each statement runs independently starting from x = 5:',
    wordBank: ['6', '3', '15', '1', '2', '10'],
    rows: [
      { id: 'r1', expression: 'x++;', correctValue: '6' },
      { id: 'r2', expression: 'x -= 2;', correctValue: '3' },
      { id: 'r3', expression: 'x *= 3;', correctValue: '15' },
      { id: 'r4', expression: 'x %= 4;', correctValue: '1' },
      { id: 'r5', expression: 'x /= 2;', correctValue: '2' },
    ],
    hint: 'ابدأ من x = 5 في كل صف على حدة، وانتبه أن 5 / 2 قسمة صحيحة.',
    explanation: '5+1=6، 5-2=3، 5*3=15، 5%4=1، 5/2=2 (قسمة صحيحة).',
  },
  {
    id: 'p1-q49',
    sourceLabel: 'File 1 · Q49',
    type: 'classify',
    section: 'Drag & Drop',
    topic: 'Ch2 · Basics of C++',
    prompt: 'Classify the following C++ identifiers into Valid or Invalid:',
    instruction: 'Drag or click each identifier into the correct category:',
    items: [
      'payRate',
      '40Hours',
      'box_22',
      'cost_in_$',
      'int',
      '_total',
      'Get Date',
      'first-name',
      'hours40',
      'MAX_HOUR',
    ],
    buckets: {
      validLabel: 'Valid ✔',
      invalidLabel: 'Invalid ✘',
    },
    correctValid: ['payRate', 'box_22', '_total', 'hours40', 'MAX_HOUR'],
    correctInvalid: ['40Hours', 'cost_in_$', 'int', 'Get Date', 'first-name'],
    hint: 'الاسم الصالح يبدأ بحرف أو _ ويحتوي فقط على حروف وأرقام و _ ولا يكون كلمة محجوزة ولا يحتوي مسافات أو رموز خاصة.',
    explanation: 'Invalid: يبدأ برقم (40Hours)، رمز خاص ($)، كلمة محجوزة (int)، فراغ (Get Date)، شرطة (first-name) تُفسر كطرح.',
  },
  {
    id: 'p1-q50',
    sourceLabel: 'File 1 · Q50',
    type: 'order-lines',
    section: 'Drag & Drop',
    topic: 'Ch3 · Input/Output',
    prompt: 'Arrange the lines in order to form a valid C++ program that prints "Sum is 7":',
    instruction: 'Drag or click the lines into slots 1 through 8 in the correct order:',
    lines: [
      { id: 'A', code: 'cout << "Sum is " << sum << endl;' },
      { id: 'B', code: 'int a = 3, b = 4, sum;' },
      { id: 'C', code: 'return 0;' },
      { id: 'D', code: 'sum = a + b;' },
      { id: 'E', code: '#include <iostream>' },
      { id: 'F', code: 'using namespace std;' },
      { id: 'G', code: 'int main() {' },
      { id: 'H', code: '}' },
    ],
    acceptedOrders: [['E', 'F', 'G', 'B', 'D', 'A', 'C', 'H']],
    hint: 'ابدأ بـ #include ثم using namespace std ثم int main() { ثم تعريف المتغيرات، الحساب، الطباعة، return 0;، وأخيراً }.',
    explanation: 'الترتيب الصحيح: E ← F ← G ← B ← D ← A ← C ← H.',
  },
];
