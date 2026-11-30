import { ExamQuestion } from '../types/exam';

export const PDF2_QUESTIONS: ExamQuestion[] = [
  {
    id: 'p2-q1',
    sourceLabel: 'File 2 · Q1',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'Given int x = 3, y = 4, z = 7, w = 1; what is the Output?',
    code: `int x = 3, y = 4, z = 7, w = 1;
cout << " x==y : " << (x == y) << endl;
cout << " x!=z : " << (x != z) << endl;
cout << " y==z-3 : " << (y == z - 3) << endl;
cout << " !(z>w) : " << !(z > w) << endl;
cout << " x+y<z : " << (x + y < z) << endl;`,
    correctAnswers: [
      ' x==y : 0\n x!=z : 1\n y==z-3 : 1\n !(z>w) : 0\n x+y<z : 0',
    ],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line (watch leading spaces)...',
    hint: 'المقارنات ترجع 1 (true) أو 0 (false). انتبه أن كل نص يبدأ بمسافة واحدة قبل الاسم ومسافة قبل وبعد النقطتين!',
    explanation: 'x==y غلط (0)، x!=z صح (1)، y==z-3 → 4==4 صح (1)، !(z>w) → !1 = 0، و x+y<z → 7<7 غلط (0).',
  },
  {
    id: 'p2-q2',
    sourceLabel: 'File 2 · Q2',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output of the following C++ code?',
    code: `int a = 5, b = 6, c;
a = (b++) + 3;
cout << a << " " << b << endl;
c = 2 * a + (++b);
cout << a << " " << b << " " << c << endl;
b = 4 * (++c) - (a++);
cout << a << " " << b << " " << c << endl;`,
    correctAnswers: ['9 7\n9 8 26\n10 99 27'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'تتبّع القيم سطراً بسطر: b++ يستخدم 6 ثم تصبح b=7، وفي السطر الأخير ++c يستخدم 27 و a++ يستخدم 9 ثم تصبح a=10.',
    explanation: 'الجملة 1: a=6+3=9 ثم b=7. الجملة 2: b=8 ثم c=2*9+8=26. الجملة 3: c=27، b=4*27-9=99، ثم a=10.',
  },
  {
    id: 'p2-q3',
    sourceLabel: 'File 2 · Q3',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output of the following C++ code?',
    code: `int x = 5, y;
int z = 3, w;
y = x % z;
z = 2 * (y + 3);
w = ((x - 2) * y) + z;
z -= x;
cout << "x =" << x << endl << "y =" << y << endl;
cout << "z =" << z << endl << "w =" << w << endl;`,
    correctAnswers: ['x =5\ny =2\nz =5\nw =16'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'لاحظ المسافة في النص المطبوع: توجد مسافة قبل "=" ولا توجد مسافة بعد "=".',
    explanation: 'y=5%3=2، z=2*(2+3)=10، w=(3*2)+10=16، وبعدها z=10-5=5.',
  },
  {
    id: 'p2-q4',
    sourceLabel: 'File 2 · Q4',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch3 · Input/Output',
    prompt: 'What is the Output? (Escape Sequences)',
    code: `cout << "Hello World" << endl;
cout << "\\"First Exam\\"" << endl;
cout << "AAA\\nBBB" << endl;
cout << "cs101\\'\\\\t\\'";`,
    correctAnswers: ['Hello World\n"First Exam"\nAAA\nBBB\ncs101\'\\t\''],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: '\\" يطبع علامة اقتباس، و \\\\ يطبع \\ واحدة، لذا \\\\t يطبع \\t حرفياً وليس Tab!',
    explanation: '\\" تطبع علامة اقتباس، \\n سطر جديد، \\\' تطبع \'، و \\\\ تطبع \\ واحدة (فـ \\\\t تطلع \\t حرفياً).',
  },
  {
    id: 'p2-q5',
    sourceLabel: 'File 2 · Q5',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output? (static_cast)',
    code: `cout << static_cast<int>(12) % static_cast<int>('B') << endl;
cout << static_cast<int>(12.9) << endl;
cout << static_cast<int>(-12.9) << endl;
double x = -5.99;
cout << static_cast<int>(++x);`,
    correctAnswers: ['12\n12\n-12\n-4'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: "'B' = 66 في ASCII و 12 % 66 = 12. الـ cast يقطع الكسر باتجاه الصفر، و ++x تجعل -5.99 تصبح -4.99.",
    explanation: "'B' = 66 فـ 12%66 = 12. الـ cast يقطع الكسر: 12.9→12 و -12.9→-12. ++x تجعل x = -4.99 ثم cast يعطي -4.",
  },
  {
    id: 'p2-q6',
    sourceLabel: 'File 2 · Q6',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output of the following C++ code?',
    code: `int x = 10.8;
double y = 9;
cout << x / 2 << " " << y / 2 << endl;
cout << 10 * 5.3 - 7 / 3 << endl;`,
    correctAnswers: ['5 4.5\n51'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'المتغير x نوعه int فيخزّن 10 فقط، وفي السطر الثاني 7 / 3 قسمة صحيحة نتيجتها 2.',
    explanation: 'int x يخزّن 10 فـ x/2=5 و y/2=4.5. و 10*5.3=53، و 7/3=2 (صحيحة) فالناتج 51.',
  },
  {
    id: 'p2-q7',
    sourceLabel: 'File 2 · Q7',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output? (Logical + static_cast)',
    code: `cout << !(1 && !(0 || 1)) << endl;
cout << static_cast<double>(static_cast<int>(18.7 - 13.5) % 3) + 2;`,
    correctAnswers: ['1\n4'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'احسب ما داخل الأقواس من الداخل للخارج: (0 || 1) = 1، ثم انفه، ثم &&، ثم انفه.',
    explanation: '!(1 && !1) = !(1 && 0) = !0 = 1. و (18.7-13.5)=5.2 ← int=5 ← 5%3=2 ← 2+2=4.',
  },
  {
    id: 'p2-q8',
    sourceLabel: 'File 2 · Q8',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output? (Watch operator precedence)',
    code: `int i, j, k;
i = 10;
j = 3;
int x = 2, y = 5, z = 3, w = 4;
k = (i % j * i / 3) / (j % i - j / i);
z *= x + y - 3;
w += x * y - 3;
cout << k << " " << z << " " << w << endl;`,
    correctAnswers: ['1 12 11'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'في z *= x + y - 3 تُحسب الجهة اليمنى كاملة (2+5-3) قبل الضرب في z. وكذلك في w +=.',
    explanation: 'i%j=1 → 1*10/3=3. المقام: 3%10 - 3/10 = 3 - 0 = 3. إذن k=3/3=1. z*=4 → 12. w+=(10-3) → 11.',
  },
  {
    id: 'p2-q9',
    sourceLabel: 'File 2 · Q9',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch2 · Basics of C++',
    prompt: 'What is the Output? (Ternary operator)',
    code: `int n, k = 5, a;
n = (100 % k ? k + 1 : k - 1);
cout << n << " " << k << endl;
a = 15 - 12 / 3 + 2;
cout << "a= " << a;`,
    correctAnswers: ['4 5\na= 13'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: '100 % 5 يساوي 0، وفي الشرط 0 تعني false فيختار القيمة بعد النقطتين (k - 1). انتبه للمسافة بعد a=.',
    explanation: '100%5=0 يعني false فيأخذ k-1=4. و a = 15 - 4 + 2 = 13.',
  },
  {
    id: 'p2-q11',
    sourceLabel: 'File 2 · Q11',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (switch without break)',
    code: `int number = 0;
switch (number) {
    case 0: cout << "red! ";
    case 2: cout << "yellow! "; break;
    case 1: cout << "green! "; break;
    default: cout << "black! "; break;
}`,
    correctAnswers: ['red! yellow! '],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'لاحظ المسافة بعد كل من "red! " و "yellow! " وعدم وجود break في case 0.',
    explanation: 'دخل case 0 وطبع red! وبدون break أكمل إلى case 2 فطبع yellow! ثم توقف عند break.',
  },
  {
    id: 'p2-q12',
    sourceLabel: 'File 2 · Q12',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (x-- inside condition; use Insert Tab for \\t)',
    code: `int x = 5;
if (x-- == 4)
    cout << "one\\t";
cout << x << "\\t";
cout << "two";`,
    correctAnswers: ['4\ttwo'],
    hasTab: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output (use Insert Tab for \\t)...',
    hint: 'x-- يقارن 5 == 4 (غلط) ثم ينقص x إلى 4. تذكّر أن "\\t" يطبع Tab (استخدم زر Insert Tab).',
    explanation: 'الشرط يقارن 5==4 (غلط) وبعدها x تنقص لـ 4. فيطبع 4 ثم Tab ثم two.',
  },
  {
    id: 'p2-q13',
    sourceLabel: 'File 2 · Q13',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (Watch the semicolon)',
    code: `int x = 6;
if (x + 2 > 10);
    cout << "Alpha ";
cout << "Beta";
cout << x;`,
    correctAnswers: ['Alpha Beta6'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'الفاصلة المنقوطة بعد شرط if تنهي جملة if فوراً، فتُطبع كل جمل cout الثلاث.',
    explanation: 'الفاصلة المنقوطة بعد الـ if تجعل جسمها جملة فاضية، فكل cout بعدها تنفذ دائماً.',
  },
  {
    id: 'p2-q14',
    sourceLabel: 'File 2 · Q14',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (cast + bool)',
    code: `if (static_cast<int>(6.9) - 3.4 >= 2.6)
    cout << "#";
cout << "@";
if (static_cast<bool>('A') == 'A')
    cout << "%";
cout << "*" << endl;`,
    correctAnswers: ['#@*'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: "static_cast<bool>('A') تعطي 1 (true)، بينما 'A' قيمتها 65 في ASCII؛ هل 1 == 65؟",
    explanation: "static_cast<int>(6.9)=6 ثم 6-3.4=2.6 (صح) فيطبع #. @ دائماً. bool('A')=1 بينما 'A'=65 فلا يطبع %.",
  },
  {
    id: 'p2-q15',
    sourceLabel: 'File 2 · Q15',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output if the input is x = 2? (Use Insert Tab for \\t)',
    code: `int x, y;
cin >> x;
switch (x) {
    case 1:
    case 2:
    case 3: y = 2 * x;
        cout << "x=" << x << "\\t" << "y=" << y;
        break;
    case 8: y = 3 * x + 5;
        cout << "x=" << x << "\\t" << "y=" << y;
        break;
    default: cout << "\\nAre you sure?!!";
}`,
    correctAnswers: ['x=2\ty=4'],
    hasTab: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output (use Insert Tab for \\t)...',
    hint: 'case 2 فارغ فينزل إلى case 3، ثم يطبع x=2 و Tab و y=4.',
    explanation: 'case 2 فاضي فيكمل لـ case 3: y=2*2=4 ويطبع x=2 ثم Tab ثم y=4 ثم break.',
  },
  {
    id: 'p2-q16',
    sourceLabel: 'File 2 · Q16',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (Comparing strings inside switch)',
    code: `string x = "ab", y = "AB", k = "Abc";
switch (y >= x) {
case 0:
    cout << (k >= y ? "A" : "B") << " ";
case 1:
    if (x > y && y <= k)
        cout << "C" << endl;
    else
        cout << "D" << endl;
}`,
    correctAnswers: ['A C'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'الحروف الكبيرة (A..Z) في ASCII أصغر من الحروف الصغيرة (a..z). ولا يوجد break بعد case 0.',
    explanation: 'في ASCII الحروف الكبيرة قبل الصغيرة: "AB">="ab" غلط ← case 0. "Abc">="AB" صح فيطبع A ثم يكمل لـ case 1 ويطبع C.',
  },
  {
    id: 'p2-q17',
    sourceLabel: 'File 2 · Q17',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (Nested if / else)',
    code: `int x = -5;
if (x < 0)
    if (x >= 5)
        x += 2;
    else
        x += 5;
else
    x += 10;
cout << x << endl;`,
    correctAnswers: ['0'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'x < 0 صحيح، والشرط الداخلي x >= 5 خطأ فيدخل في else الداخلية.',
    explanation: 'x<0 صح → الـ if الداخلي: x>=5 غلط → else الداخلي: x = -5+5 = 0. الـ else الأخير للـ if الأول فلا ينفذ.',
  },
  {
    id: 'p2-q18',
    sourceLabel: 'File 2 · Q18',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch4 · Selection',
    prompt: 'What is the Output? (while + switch + break/continue; use Insert Tab)',
    code: `int a = 2, b = 3, c = b / a;
while (true) {
    cout << "a\\tb\\tc" << endl;
    switch (c) {
    case 0:
        c = !(b <= a || a != b) ? 3 : 4; break;
    case 1:
        c = !(b <= a || a != b) ? 5 : 6; break;
    default:
        c = a + b;
    }
    if (c % 2 == 0)
        break;
    else
        continue;
    ++a;
}
cout << a << "\\t" << b-- << "\\t" << c;`,
    correctAnswers: ['a\tb\tc\n2\t3\t6'],
    multiline: true,
    hasTab: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter both lines (use Insert Tab for \\t)...',
    hint: 'c = 3 / 2 = 1 فيدخل case 1. لاحظ أن b-- يطبع 3 قبل النقصان، وكل الفواصل بين الأعمدة هي Tab (\\t).',
    explanation: 'c=1 → case 1: !(false||true)=false فيأخذ 6. c=6 زوجي → break. يطبع a\\tb\\tc ثم 2\\t3\\t6.',
  },
  {
    id: 'p2-q20',
    sourceLabel: 'File 2 · Q20',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output if the input is: 10 58 50 65 -999 ? (Sentinel)',
    code: `int num, sum = 0;
cin >> num;
while (num != -999) {
    sum += num % 50;
    cin >> num;
}
cout << "The sum = " << sum << endl;`,
    correctAnswers: ['The sum = 33'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'اجمع باقي قسمة كل رقم على 50 (قبل -999)، وانتبه لحالة الحروف والمسافات في "The sum = ".',
    explanation: '10%50=10، 58%50=8، 50%50=0، 65%50=15 → المجموع 33. -999 يوقف الحلقة.',
  },
  {
    id: 'p2-q21',
    sourceLabel: 'File 2 · Q21',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (do...while + break)',
    code: `int j = 2, i = 3;
do {
    cout << "i+j=" << i + j << endl;
    if (j == 4) break;
    j++;
} while (i <= 9);`,
    correctAnswers: ['i+j=5\ni+j=6\ni+j=7'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'i ثابتة (3) لذا الشرط صحيح دائماً، وتتوقف الحلقة فقط عند j == 4 بسبب break.',
    explanation: 'القيم: j=2 → i+j=5، j=3 → i+j=6، j=4 → i+j=7 ثم break.',
  },
  {
    id: 'p2-q22',
    sourceLabel: 'File 2 · Q22',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (Flag + post-decrement)',
    code: `int num = 4;
bool flag = true;
while (flag) {
    if (num-- == 0)
        flag = false;
    cout << num << " ";
    num--;
}`,
    correctAnswers: ['3 1 -1 '],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'في كل دورة ينقص num مرتين (مرة داخل الشرط بعد المقارنة ومرة في نهاية الجسم). انتبه للمسافة بعد -1.',
    explanation: 'الدورة 1: 4==0 غلط → num=3 يطبع 3 → num=2. الدورة 2: 2==0 غلط → num=1 يطبع 1 → num=0. الدورة 3: 0==0 صح → flag=false، num=-1 يطبع -1 → num=-2 ثم تتوقف.',
  },
  {
    id: 'p2-q23',
    sourceLabel: 'File 2 · Q23',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (continue)',
    code: `int j = 2;
while (j < 10) {
    j++;
    if (j % 2 == 1)
        continue;
    cout << j << " ";
}`,
    correctAnswers: ['4 6 8 10 '],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'j تزيد قبل الفحص، وعندما j = 9 يدخل الحلقة (9 < 10) فتصبح 10 وتُطبع مع مسافة بعدها.',
    explanation: 'j تزيد أولاً؛ إذا صارت فردية يتخطى الطباعة. القيم الزوجية المطبوعة: 4 6 8 10 .',
  },
  {
    id: 'p2-q24',
    sourceLabel: 'File 2 · Q24',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output of the following C++ code?',
    code: `for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 4; j++)
        if (i == 3)
            cout << "* ";
        else
            cout << "$ ";
    cout << endl;
}`,
    correctAnswers: ['$ $ $ $ \n$ $ $ $ \n* * * * \n$ $ $ $ '],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line (watch trailing spaces)...',
    hint: 'كل رمز يطبع بعده مسافة ("* " أو "$ ")، لذا ينتهي كل سطر من الأسطر الأربعة بمسافة.',
    explanation: 'كل سطر فيه 4 رموز وبعد كل رمز مسافة. السطر الثالث (i==3) نجوم والباقي $.',
  },
  {
    id: 'p2-q25',
    sourceLabel: 'File 2 · Q25',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output of the following C++ code?',
    code: `for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++)
        if (i % 2 == 0 && j % 2 == 0)
            cout << "A ";
        else
            cout << "B ";
    cout << endl;
}`,
    correctAnswers: ['B B B \nB A B \nB B B '],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line (watch trailing spaces)...',
    hint: 'الحرف A يُطبع فقط عندما يكون i و j كلاهما زوجيين (2, 2)، وبعد كل حرف مسافة.',
    explanation: 'A تطلع بس لما i و j زوجيين معاً: (2,2) فقط. باقي الخلايا B مع مسافة بعد كل حرف.',
  },
  {
    id: 'p2-q26',
    sourceLabel: 'File 2 · Q26',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (Empty for header)',
    code: `int a = 1;
for (;;) {
    if (a > 5) break;
    cout << a++;
}`,
    correctAnswers: ['12345'],
    strictWhitespaceAndCase: true,
    placeholder: 'Enter the exact output...',
    hint: 'تطبع الأرقام متلاصقة بدون مسافات حتى يصبح a = 6 فيتوقف عند break.',
    explanation: 'الـ for (;;) لانهائية لكن break توقفها عندما يصبح a=6. يطبع 12345 متلاصقين.',
  },
  {
    id: 'p2-q27',
    sourceLabel: 'File 2 · Q27',
    type: 'short-answer',
    section: 'Trace (Output)',
    topic: 'Ch5 · Repetition',
    prompt: 'What is the Output? (nested while)',
    code: `int j;
for (int i = 1; i < 5; i++) {
    j = 0;
    while (++j) {
        if (i == j) {
            cout << i * j;
            break;
        }
        else
            cout << "*";
    }
    cout << endl;
}`,
    correctAnswers: ['1\n*4\n**9\n***16'],
    multiline: true,
    strictWhitespaceAndCase: true,
    placeholder: 'Enter each line of output...',
    hint: 'لكل i من 1 إلى 4: يطبع * عندما j < i، وعندما j == i يطبع i*j ويتوقف بـ break.',
    explanation: 'لكل i يطبع * عن كل j أصغر من i، وبعدين لما i==j يطبع i*j ويعمل break: 1، *4، **9، ***16.',
  },
  {
    id: 'p2-q39',
    sourceLabel: 'File 2 · Q39',
    type: 'multiple-choice',
    section: 'True / False',
    topic: 'Ch5 · Repetition',
    prompt: 'The following code prints the numbers from 1 to 5 and then stops:',
    code: `for (int i = 1; i <= 5; i--)
    cout << i << " ";`,
    options: [
      { id: 'true', label: 'a.', value: 'True (صح)' },
      { id: 'false', label: 'b.', value: 'False (غلط)' },
    ],
    correctOptionId: 'false',
    hint: 'انتبه لاتجاه التحديث (i--) مقارنة بالشرط (i <= 5).',
    explanation: 'غلط: i تنقص كل مرة فالشرط i<=5 دائماً صح ← حلقة لانهائية (infinite loop).',
  },
  {
    id: 'p2-q42',
    sourceLabel: 'File 2 · Q42',
    type: 'short-answer',
    section: 'Choose the Code',
    topic: 'Ch4-5 · Selection + Repetition',
    prompt: 'Write the line numbers that contain a Syntax Error (will not compile):',
    code: `1: int x = 1;
2: do {
3:     cout << x << endl;
4:     x += 10;
5: } while (x > 100)
6: if (x > 50);
7:     cout << "Second Exam" << endl;
8: else
9:     cout << "Easy exam";`,
    correctAnswers: ['5, 8', '5,8', '5 8', '5 and 8'],
    strictWhitespaceAndCase: false,
    placeholder: 'e.g. 5, 8',
    hint: 'تنتهي do...while بفاصلة منقوطة؛ والفاصلة المنقوطة بعد if تفصلها عن else.',
    explanation: 'سطر 5 (ناقص ; بعد while(...)) وسطر 8 (else بدون if مرتبط لأن if (x > 50); انتهت بفاصلة منقوطة).',
  },
  {
    id: 'p2-q44',
    sourceLabel: 'File 2 · Q44',
    type: 'drag-drop',
    section: 'Drag & Drop',
    topic: 'Ch5 · Repetition',
    prompt: 'Drag and drop to rewrite the for loop as a while loop (Result: 9):',
    instruction: 'Equivalent to: for (int i = 5; i >= -3; i--) sum += i;',
    codeTemplate: `int sum = 0;
int i = ___BLANK_0___;
while (___BLANK_1___) {
    sum += i;
    ___BLANK_2___;
}
cout << sum;`,
    options: [
      { id: '1', label: '1.', value: '5' },
      { id: '2', label: '2.', value: '-3' },
      { id: '3', label: '3.', value: '0' },
      { id: '4', label: '4.', value: 'i >= -3' },
      { id: '5', label: '5.', value: 'i > -3' },
      { id: '6', label: '6.', value: 'i--' },
      { id: '7', label: '7.', value: 'i++' },
    ],
    correctBlanks: ['5', 'i >= -3', 'i--'],
    hint: 'التهيئة قبل while، الشرط نفسه i >= -3، والتحديث i-- في آخر جسم الحلقة.',
    explanation: 'التهيئة i=5، شرط الاستمرار نفس شرط الـ for (i >= -3)، والتحديث i-- بآخر الـ loop.',
  },
  {
    id: 'p2-q45',
    sourceLabel: 'File 2 · Q45',
    type: 'drag-drop',
    section: 'Drag & Drop',
    topic: 'Ch4 · Selection',
    prompt: 'Drag and drop to rewrite the if statement using switch:',
    instruction:
      'Equivalent to: if (x == 4 || x == 5) cout << "A "; else if (x == 6) cout << "B "; else cout << "C ";',
    codeTemplate: `switch (___BLANK_0___) {
    case 4:
    case ___BLANK_1___: cout << "A "; break;
    case 6: cout << "B "; ___BLANK_2___;
    ___BLANK_3___: cout << "C ";
}`,
    options: [
      { id: '1', label: '1.', value: 'x' },
      { id: '2', label: '2.', value: '5' },
      { id: '3', label: '3.', value: '4' },
      { id: '4', label: '4.', value: 'break' },
      { id: '5', label: '5.', value: 'continue' },
      { id: '6', label: '6.', value: 'default' },
      { id: '7', label: '7.', value: 'else' },
    ],
    correctBlanks: ['x', '5', 'break', 'default'],
    hint: 'case 4 فارغ ليسقط إلى case 5، وبعد طباعة B نحتاج break، وبدل else نستخدم default.',
    explanation: 'case 4 فاضية عشان تكمل لـ case 5 (نفس نتيجة ||)، وبعد B بنحط break، وآخر حالة default بدل else.',
  },
  {
    id: 'p2-q46',
    sourceLabel: 'File 2 · Q46',
    type: 'order-lines',
    section: 'Drag & Drop',
    topic: 'Ch5 · Repetition',
    prompt:
      'Arrange the lines (inside main) for a program that reads numbers until 0 or a non-multiple of 3, then prints the average of multiples of 3:',
    instruction: 'Drag or click the lines into slots 1 through 8 in the correct order:',
    lines: [
      { id: 'A', code: 'if (count > 0) cout << (double)sum / count;' },
      { id: 'B', code: 'while (x != 0 && x % 3 == 0) {' },
      { id: 'C', code: 'int x, count = 0, sum = 0;' },
      { id: 'D', code: 'cin >> x;' },
      { id: 'E', code: '}' },
      { id: 'F', code: 'cin >> x;' },
      { id: 'G', code: 'sum += x;' },
      { id: 'H', code: 'count++;' },
    ],
    acceptedOrders: [
      ['C', 'D', 'B', 'G', 'H', 'F', 'E', 'A'],
      ['C', 'F', 'B', 'G', 'H', 'D', 'E', 'A'],
      ['C', 'D', 'B', 'H', 'G', 'F', 'E', 'A'],
      ['C', 'F', 'B', 'H', 'G', 'D', 'E', 'A'],
    ],
    hint: 'عرّف المتغيرات، اقرأ أول رقم قبل while، ثم داخل while اجمع وعدّ واقرأ الرقم التالي، وأخيراً اطبع المعدل بعد }.',
    explanation:
      'تعريف المتغيرات ← قراءة أول رقم ← while بالشرط ← تجميع وعدّ وقراءة التالي ← إغلاق ← طباعة المعدل (مع حماية القسمة على صفر).',
  },
];
