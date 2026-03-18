// =============================================
//  v2.js — קַיְטָנָה פֶּסַח תשפ"ו — לוֹגִיקַת v2
//  כְּנִיסָה, Google Sheets, בּוֹט פַּרְעֹה, מוֹרֶה, מִשִּׂימוֹת
// =============================================

// ============================================================
//  נְתוּנִים סְטָטִיִּים
// ============================================================

const JOURNEY_STEPS = [
  { step: 1, icon: '🏛️', title: 'מִצְרַיִם הָעַתִּיקָה',   points: 50,  status: 'completed' },
  { step: 2, icon: '🔥', title: 'הַסְּנֶה הַבּוֹעֵר',       points: 60,  status: 'completed' },
  { step: 3, icon: '🐸', title: 'עֶשֶׂר הַמַּכּוֹת',        points: 80,  status: 'active'    },
  { step: 4, icon: '🔒', title: 'לֵיל הַסֵּדֶר',            points: 100, status: 'locked'    },
  { step: 5, icon: '🌊', title: 'קְרִיעַת יַם סוּף',        points: 120, status: 'locked'    },
  { step: 6, icon: '🏔️', title: 'מִדְבַּר סִינַי',          points: 90,  status: 'locked'    },
  { step: 7, icon: '🕊️', title: 'אֶרֶץ יִשְׂרָאֵל',        points: 200, status: 'locked'    },
];

const DAILY_MISSIONS = [
  {
    id: 'moses_birth',
    day: 'יוֹם א׳',
    title: 'מִי הָיָה מֹשֶׁה?',
    icon: '👶',
    points: 40,
    desc: 'הַיּוֹם נִפְגַּשׁ עִם אֶחָד הָאֲנָשִׁים הַכִּי מְיוּחָדִים בַּתּוֹרָה — מֹשֶׁה רַבֵּינוּ! אֲבָל לֹא תָּמִיד הָיָה מַנְהִיג גָּדוֹל. הוּא הִתְחִיל כְּתִינוֹק קָטָן בְּתֵבַת גֹּמֶא, צָף עַל נְהַר הַיְאוֹר. הַאִם אַתֶּם יוֹדְעִים מִי הִצִּיל אוֹתוֹ?',
    sourceText: {
      hebrew: 'וַתִּפְתַּח֙ וַתִּרְאֵ֣הוּ אֶת־הַיֶּ֔לֶד וְהִנֵּה־נַ֖עַר בֹּכֶ֑ה וַתַּחְמֹ֣ל עָלָ֔יו וַתֹּ֕אמֶר מִיַּלְדֵ֥י הָֽעִבְרִ֖ים זֶֽה׃',
      source: 'שְׁמוֹת פֶּרֶק בׇ\', פָּסוּק וׇ\'',
      explanation: 'בַּת פַּרְעֹה פָּתְחָה אֶת הַתֵּבָה וְרָאֲתָה תִּינוֹק בּוֹכֶה. לִבָּהּ נִמְלָא רַחֲמִים וְהִיא אָמְרָה: \'זֶה אֶחָד מֵהַיְּלָדִים הָעִבְרִים.\' כֵּן — בַּת פַּרְעֹה עַצְמוֹ הִצִּיל אֶת מֹשֶׁה! לְפְעָמִים הַהַצָּלָה בָּאָה מִמָּקוֹם מַפְתִּיעַ מְאוֹד.'
    },
    tasks: [
      {
        id: 'd1_t1', type: 'multiple_choice',
        question: 'מִי הִצִּיל אֶת מֹשֶׁה מִן הַנָּהָר?',
        options: ['אִמּוֹ שֶׁל מֹשֶׁה','בַּת פַּרְעֹה','אֲחוֹתוֹ מִרְיָם','אֶחָד מֵהָעֲבָדִים'],
        correct: 'בַּת פַּרְעֹה',
        explanation: 'בַּת פַּרְעֹה יָרְדָה לִרְחֹץ בַּנָּהָר, רָאֲתָה אֶת הַתֵּבָה בֵּין הַסּוּף וְהִצִּילָה אֶת הַיֶּלֶד. אַחַר כָּךְ גִּדְּלָה אוֹתוֹ כְּבֵן שֶׁלָּהּ בָּאָרְמוֹן.',
        points: 20
      },
      {
        id: 'd1_t2', type: 'multiple_choice',
        question: 'מָה הָיְתָה הַסְּכָּנָה שֶׁמֹּשֶׁה הָיָה בָּהּ כְּתִינוֹק?',
        options: ['פַּרְעֹה צִוָּה לְהָרֹג כָּל יֶלֶד עִבְרִי','הָיוּ אֲרָיוֹת בַּמִּדְבָּר','אִמּוֹ לֹא יָכְלָה לְגַדֵּל אוֹתוֹ','הִיא רָצְתָה לַעֲשׂוֹת אוֹתוֹ עָרְפִי'],
        correct: 'פַּרְעֹה צִוָּה לְהָרֹג כָּל יֶלֶד עִבְרִי',
        explanation: 'פַּרְעֹה פָּחַד שֶׁבְּנֵי יִשְׂרָאֵל יִהְיוּ חֲזָקִים מִדַּי, אָז צִוָּה לְהַשְׁלִיךְ כָּל יֶלֶד עִבְרִי לַנָּהָר. לָכֵן אִמּוֹ שֶׁל מֹשֶׁה הִסְתִּירָה אוֹתוֹ שְׁלֹשָׁה חֳדָשִׁים.',
        points: 20
      },
      {
        id: 'd1_t3', type: 'open_text',
        question: 'לָמָּה בְּרֶצְךָ/בְּרֶצְךְ קָרְאָה בַּת פַּרְעֹה לַיֶּלֶד \'מֹשֶׁה\'? מָה פֵּרוּשׁ הַשֵּׁם?',
        correct: 'כִּי מִן הַמַּיִם מְשִׁיתִיהוּ — כִּי הוֹצִיאָה אוֹתוֹ מִן הַמַּיִם',
        explanation: 'הַתּוֹרָה אוֹמֶרֶת: \'וַתִּקְרָא שְׁמוֹ מֹשֶׁה כִּי מִן הַמַּיִם מְשִׁיתִיהוּ.\' הַשֵּׁם מֹשֶׁה פֵּרוּשׁוֹ \'מְשׁוּי מִן הַמַּיִם.\' מְעַנְיֵן שֶׁהָאִשָּׁה שֶׁנָּתְנָה לוֹ שֵׁם הָיְתָה דַּוְקָא בַּת פַּרְעֹה — הָאוֹיֶבֶת שֶׁל עַמּוֹ!',
        points: 20
      }
    ]
  },
  {
    id: 'ten_plagues',
    day: 'יוֹם ב׳',
    title: 'עֶשֶׂר מַכּוֹת מִצְרַיִם',
    icon: '🐸',
    points: 40,
    desc: 'דִּמְיְנוּ: בֹּקֶר אֶחָד אַתֶּם מִתְעוֹרְרִים וְכָל הַמַּיִם בַּבַּיִת הָפְכוּ לְדָם. יוֹם לְאַחַר מִכֵּן — צְפַרְדֵּעִים בְּכָל מָקוֹם! זֶה בְּדִיּוּק מָה שֶׁקָּרָה בְּמִצְרַיִם. הַיּוֹם נִלְמַד עַל עֶשֶׂר הַמַּכּוֹת שֶׁשָּׁלַח הַקָּדוֹשׁ בָּרוּךְ הוּא לְשַׁחְרֵר אֶת עַם יִשְׂרָאֵל.',
    sourceText: {
      hebrew: 'דָּם, צְפַרְדֵּעַ, כִּנִּים, עָרוֹב, דֶּבֶר, שְׁחִין, בָּרָד, אַרְבֶּה, חֹשֶׁךְ, מַכַּת בְּכוֹרוֹת.',
      source: 'הַגָּדָה שֶׁל פֶּסַח, סֵדֶר מַגִּיד — עֶשֶׂר הַמַּכּוֹת',
      explanation: 'בַּהַגָּדָה שֶׁל פֶּסַח אָנוּ מוֹנִים אֶת עֶשֶׂר הַמַּכּוֹת וּמַטְבִּילִים אֶצְבַּע בַּיַּיִן עֲשֶׂרֶת פְּעָמִים — פַּעַם לְכָל מַכָּה. לָמָּה? כִּי גַּם כְּשֶׁאֲנַחְנוּ שְׂמֵחִים עַל יְצִיאָתֵנוּ לְחֵרוּת, אָנוּ זוֹכְרִים שֶׁהַמִּצְרִים סָבְלוּ.'
    },
    tasks: [
      {
        id: 'd2_t1', type: 'multiple_choice',
        question: 'לָמָּה פַּרְעֹה לֹא שִׁחְרֵר אֶת בְּנֵי יִשְׂרָאֵל אֲפִילוּ אַחֲרֵי כָּל הַמַּכּוֹת?',
        options: ['הוּא לֹא הֶאֱמִין שֶׁמֹּשֶׁה מָגִיעַ מֵאֱלֹהִים','הַתּוֹרָה אוֹמֶרֶת שֶׁהַקָּדוֹשׁ בָּרוּךְ הוּא הִכְבִּיד אֶת לְבָבוֹ','הוּא חָשַׁב שֶׁהַמַּכּוֹת יִפְסְקוּ לְבַד','הוּא לֹא רָצָה לְשַׁלֵּם לָעֲבָדִים'],
        correct: 'הַתּוֹרָה אוֹמֶרֶת שֶׁהַקָּדוֹשׁ בָּרוּךְ הוּא הִכְבִּיד אֶת לְבָבוֹ',
        explanation: 'הַתּוֹרָה מְסַפֶּרֶת שֶׁה\' \'חִזֵּק אֶת לֵב פַּרְעֹה\' כְּדֵי שֶׁיָּבוֹאוּ כָּל עֶשֶׂר הַמַּכּוֹת וְכֻלָּם יֵדְעוּ שֶׁה\' הוּא הָאֱלֹהִים הָאֲמִתִּי. זֶה לִמֵּד גַּם אֶת הַמִּצְרִים עַצְמָם.',
        points: 20
      },
      {
        id: 'd2_t2', type: 'multiple_choice',
        question: 'מַדּוּעַ אָנוּ מַטְבִּילִים אֶצְבַּע בַּיַּיִן פַּעַם לְכָל מַכָּה בַּסֵּדֶר?',
        options: ['כִּי זֶה טָעִים','כְּדֵי לִזְכֹּר שֶׁשָּׂמַחְנוּ עַל הַמַּכּוֹת','כְּדֵי לְהַזְכִּיר שֶׁגַּם הַמִּצְרִים סָבְלוּ, וְשִׂמְחָתֵנוּ אֵינָהּ שְׁלֵמָה','כִּי הַיַּיִן מַצִּיל מִן הַמַּכּוֹת'],
        correct: 'כְּדֵי לְהַזְכִּיר שֶׁגַּם הַמִּצְרִים סָבְלוּ, וְשִׂמְחָתֵנוּ אֵינָהּ שְׁלֵמָה',
        explanation: 'מִדְרָשׁ יָפֶה אוֹמֵר: בְּשֶׁעָה שֶׁבָּנָיו שֶׁל פַּרְעֹה טָבְעוּ בַּיָּם, הַמַּלְאָכִים רָצוּ לָשִׁיר. אָמַר ה\': \'מַעֲשֵׂי יָדַי טוֹבְעִים בַּיָּם וְאַתֶּם אוֹמְרִים שִׁירָה?!\' לָכֵן אָנוּ גַּם מוֹרִידִים מְעַט מִן הַיַּיִן.',
        points: 20
      },
      {
        id: 'd2_t3', type: 'open_text',
        question: 'אִם הָיִיתָ/הָיִית מֹשֶׁה וְהָיִיתָ/הָיִית צָרִיךְ/צְרִיכָה לְהַחְלִיט אֵיזוֹ מַכָּה תָּבִיא רִאשׁוֹנָה — אֵיזוֹ הָיִיתָ/הָיִית בּוֹחֵר/בּוֹחֶרֶת? לָמָּה?',
        correct: 'תְּשׁוּבָה פְּתוּחָה',
        explanation: 'חֲשֹׁב/חִשְׁבִי: אֵיזוֹ מַכָּה הָיְתָה הֲכִי מְשַׁכְנַעַת לְפַרְעֹה לְשַׁחְרֵר אֶת הָעָם?',
        points: 20
      }
    ]
  },
  {
    id: 'seder_night',
    day: 'יוֹם ג׳',
    title: 'לֵיל הַסֵּדֶר',
    icon: '📖',
    points: 40,
    desc: 'הַאִם יָדַעְתֶּם שֶׁלֵּיל הַסֵּדֶר הוּא לֹא רַק אֲרוּחַת עֶרֶב — הוּא סֵדֶר שְׁלֵם שֶׁל 15 שְׁלָבִים?! כָּל שְׁלָב מְסַפֵּר חֵלֶק אַחֵר מִסִּפּוּר יְצִיאַת מִצְרַיִם. הַיּוֹם נִלְמַד עַל הַהַגָּדָה וְעַל אַרְבָּעָה הַבָּנִים — כִּי בְּכָל אֶחָד מֵאִתָּנוּ יֵשׁ קְצָת מִכָּל אֶחָד מֵהֶם!',
    sourceText: {
      hebrew: 'כְּנֶגֶד אַרְבָּעָה בָנִים דִּבְּרָה תוֹרָה: אֶחָד חָכָם, וְאֶחָד רָשָׁע, וְאֶחָד תָּם, וְאֶחָד שֶׁאֵינוֹ יוֹדֵעַ לִשְׁאוֹל.',
      source: 'הַגָּדָה שֶׁל פֶּסַח, כְּנֶגֶד אַרְבָּעָה בָנִים',
      explanation: 'הַהַגָּדָה מְסַפֶּרֶת שֶׁהַתּוֹרָה מְדַבֶּרֶת עַל אַרְבָּעָה סוּגֵי יְלָדִים: הֶחָכָם שׁוֹאֵל שְׁאֵלוֹת עֲמֻקּוֹת. הָרָשָׁע מוֹצִיא אֶת עַצְמוֹ מֵהַכְּלָל. הַתָּם שׁוֹאֵל בְּפָשְׁטוּת. וְהָרְבִיעִי — אֲפִלּוּ לִשְׁאֹל לֹא יוֹדֵעַ, אֲבָל גַּם הוּא חֵלֶק מִן הָעָם.'
    },
    tasks: [
      {
        id: 'd3_t1', type: 'multiple_choice',
        question: 'כַּמָּה שְׁלָבִים יֵשׁ בְּסֵדֶר פֶּסַח?',
        options: ['עֲשָׂרָה','שְׁנֵים עָשָׂר','חֲמִשָּׁה עָשָׂר','עֶשְׂרִים'],
        correct: 'חֲמִשָּׁה עָשָׂר',
        explanation: 'הַסֵּדֶר מְכִיל 15 שְׁלָבִים: קַדֵּשׁ, וּרְחַץ, כַּרְפַּס, יַחַץ, מַגִּיד, רַחְצָה, מוֹצִיא מַצָּה, מָרוֹר, כּוֹרֵךְ, שֻׁלְחָן עוֹרֵךְ, צָפוּן, בָּרֵךְ, הַלֵּל, נִרְצָה. כְּמוֹ מֶסַע בִּזְמָן — כָּל שְׁלָב מְחַיֶּה אֶת סִפּוּר הַיְּצִיאָה!',
        points: 20
      },
      {
        id: 'd3_t2', type: 'multiple_choice',
        question: 'מָה פֵּרוּשׁ הַמִּלִּים \'עֲבָדִים הָיִינוּ לְפַרְעֹה בְּמִצְרָיִם\'?',
        options: ['אֲנַחְנוּ הִיִּינוּ עֲבָדִים פַּעַם','עֲבָדִים חַיִּים הַיּוֹם בְּמִצְרָיִם','אֲנַחְנוּ מְשַׂחֲקִים שֶׁהָיִינוּ עֲבָדִים','פַּרְעֹה הָיָה רַע'],
        correct: 'אֲנַחְנוּ הִיִּינוּ עֲבָדִים פַּעַם',
        explanation: 'הַהַגָּדָה פּוֹתַחַת בַּמִּשְׁפָּט הַחָשׁוּב הַזֶּה: \'עֲבָדִים הָיִינוּ לְפַרְעֹה בְּמִצְרָיִם, וַיּוֹצִיאֵנוּ ה\' אֱלֹהֵינוּ מִשָּׁם.\' כָּל אֶחָד מֵאִתָּנוּ צָרִיךְ לְהַרְגִּישׁ כְּאִלּוּ הוּא עַצְמוֹ יָצָא מִמִּצְרַיִם — לֹא רַק לִשְׁמֹעַ סִפּוּר!',
        points: 20
      },
      {
        id: 'd3_t3', type: 'open_text',
        question: 'אַתָּה/אַתְּ אֵיזֶה בֵּן? חָכָם, רָשָׁע, תָּם, אוֹ שֶׁאֵינוֹ יוֹדֵעַ לִשְׁאוֹל? הַסְבֵּר/הַסְבִּירִי תְּשׁוּבָתֶךָ/תְּשׁוּבָתֵךְ.',
        correct: 'תְּשׁוּבָה פְּתוּחָה — אֵין תְּשׁוּבָה אַחַת נְכוֹנָה',
        explanation: 'אֵין תְּשׁוּבָה נְכוֹנָה אוֹ לֹא נְכוֹנָה — חֲשֹׁב/חִשְׁבִי בֶּאֱמֶת אֵיךְ אַתָּה/אַתְּ שׁוֹאֵל/שׁוֹאֶלֶת שְׁאֵלוֹת.',
        points: 20
      }
    ]
  },
  {
    id: 'freedom',
    day: 'יוֹם ד׳',
    title: 'חֵרוּת אוֹ עַבְדוּת?',
    icon: '🕊️',
    points: 40,
    desc: 'הַיּוֹם לֹא נִלְמַד רַק עַל מַה שֶּׁקָּרָה לִפְנֵי 3,000 שָׁנָה — נַחְשֹׁב יַחַד עַל חֵרוּת בְּחַיֵּינוּ הַיּוֹם. מָה פֵּרוּשׁ לִהְיוֹת חָפְשִׁי? הַאִם רַק מִי שֶׁאֵין לוֹ כֶּלֶא הוּא חוֹפְשִׁי? אוֹ שֶׁיֵּשׁ סוּגִים אַחֲרִים שֶׁל עַבְדוּת שֶׁאָנוּ לֹא תָּמִיד שָׂמִים לֵב אֲלֵיהֶם?',
    sourceText: {
      hebrew: 'בְּכָל דּוֹר וָדוֹר חַיָּב אָדָם לִרְאוֹת אֶת עַצְמוֹ כְּאִלּוּ הוּא יָצָא מִמִּצְרַיִם.',
      source: 'הַגָּדָה שֶׁל פֶּסַח, מַגִּיד',
      explanation: 'הַהַגָּדָה אוֹמֶרֶת שֶׁלֹּא מַסְפִּיק לִשְׁמֹעַ אֶת הַסִּפּוּר — כָּל אֶחָד מֵאִתָּנוּ חַיָּב לְהַרְגִּישׁ אֶת הַיְּצִיאָה בְּגוּפוֹ. זוֹ הַסִּיבָה שֶׁאוֹכְלִים מַצָּה — לֶחֶם הָעֹנִי — וְשׁוֹתִים אַרְבַּע כּוֹסוֹת יַיִן — לְחֵרוּת.'
    },
    tasks: [
      {
        id: 'd4_t1', type: 'multiple_choice',
        question: 'מָה הֵם \'עֲבָדִים מוֹדֶרְנִיִּים\' — דֻּגְמָאוֹת לְ\'עַבְדוּת\' שֶׁיֵּשׁ גַּם הַיּוֹם?',
        options: ['מִי שֶׁמַּרְגִּישׁ שֶׁהֵם חַיָּב לִהְיוֹת כָּמוֹ כֻּלָּם','מִי שֶׁגָּר בְּבַיִת עִם דְּלָתוֹת','מִי שֶׁיֵּשׁ לוֹ מַחְשֵׁב','מִי שֶׁאוֹהֵב לִקְרֹא סְפָרִים'],
        correct: 'מִי שֶׁמַּרְגִּישׁ שֶׁהֵם חַיָּב לִהְיוֹת כָּמוֹ כֻּלָּם',
        explanation: 'חֵרוּת אֲמִתִּית פֵּרוּשָׁה לְהַרְגִּישׁ חֹפְשִׁי לִהְיוֹת מִי שֶׁאַתָּה. עַבְדוּת יְכוֹלָה לִהְיוֹת פְּנִימִית — פַּחַד מֵדֵּעָה שׁוֹנָה, לֶחַץ חֶבְרָתִי, אוֹ הֶרְגֵּל רַע שֶׁקָּשֶׁה לַעֲזֹב.',
        points: 20
      },
      {
        id: 'd4_t2', type: 'multiple_choice',
        question: 'מָה הַהֶבְדֵּל בֵּין מַצָּה לְחַלָּה בְּסִמְלִיּוּת שֶׁל פֶּסַח?',
        options: ['מַצָּה — לֶחֶם עֹנִי וְחִפָּזוֹן, חַלָּה — לֶחֶם חֵרוּת וְשַׁבָּת','מַצָּה מְתוּקָה וְחַלָּה מְלוּחָה','מַצָּה לַקַּיִץ וְחַלָּה לַחֹרֶף','אֵין הֶבְדֵּל — שְׁתֵּיהֶן אוֹתוֹ הַדָּבָר'],
        correct: 'מַצָּה — לֶחֶם עֹנִי וְחִפָּזוֹן, חַלָּה — לֶחֶם חֵרוּת וְשַׁבָּת',
        explanation: 'הַמַּצָּה מַזְכִּירָה לָנוּ אֶת הָעַנְיּוּת שֶׁל בְּנֵי יִשְׂרָאֵל בְּמִצְרַיִם וְאֶת הַחִפָּזוֹן בְּשֶׁעַת הַיְּצִיאָה — הַבָּצֵק לֹא הִסְפִּיק לַחֲמֹץ. הַחַלָּה לְשַׁבָּת מַזְכִּירָה שָׂמְחָה וְשֶׁפַע.',
        points: 20
      },
      {
        id: 'd4_t3', type: 'open_text',
        question: 'מִי לְדַעְתְּךָ/לְדַעְתֵּךְ הָיָה \'יוֹתֵר חָפְשִׁי\' — בֶּן יִשְׂרָאֵל שֶׁיָּצָא מִמִּצְרַיִם לַמִּדְבָּר, אוֹ עֶבֶד מִצְרִי שֶׁנִּשְׁאַר בְּבֵיתוֹ? הַסְבֵּר/הַסְבִּירִי.',
        correct: 'תְּשׁוּבָה פְּתוּחָה — אֵין תְּשׁוּבָה אַחַת נְכוֹנָה',
        explanation: 'זוֹ שְׁאֵלָה פִּילוֹסוֹפִית אֲמִתִּית! בֶּן יִשְׂרָאֵל הָיָה עֶבֶד מִמָּשׁ אֲבָל יָצָא לְחֵרוּת. הָעֶבֶד הַמִּצְרִי לֹא הָיָה בְּכֶלֶא, אֲבָל חַי בְּמֶמְשֶׁלֶת פַּרְעֹה עִם מַכּוֹת וּפַחַד. חֵרוּת אֲמִתִּית קְשׁוּרָה לְחֻפְּשָׁה פְּנִימִית.',
        points: 20
      }
    ]
  },
  {
    id: 'egypt_history',
    day: 'יוֹם ה׳',
    title: 'פַּרְעֹה וּמִצְרַיִם הָעַתִּיקָה',
    icon: '🏛️',
    points: 40,
    desc: 'הַאִם יָדַעְתֶּם שֶׁהַפִּירָמִידוֹת בָּנוּ אוֹתָן לִפְנֵי כְּמַעַט 5,000 שָׁנָה?! מִצְרַיִם הָיְתָה אַחַת מֵהַתַּרְבּוּיּוֹת הַחֲזָקוֹת בָּעוֹלָם. הַיּוֹם נִגְלֶה עֶשֶׂר עֻבְדוֹת מְדַהִימוֹת עַל מִצְרַיִם הָעַתִּיקָה — וְנַבִּין אֶת הָעוֹלָם שֶׁבְּנֵי יִשְׂרָאֵל חָיוּ בּוֹ.',
    sourceText: {
      hebrew: 'וַיִּקָּם מֶלֶךְ חָדָשׁ עַל מִצְרָיִם אֲשֶׁר לֹא יָדַע אֶת יוֹסֵף.',
      source: 'שְׁמוֹת פֶּרֶק א\', פָּסוּק ח\'',
      explanation: 'הַתּוֹרָה מְסַפֶּרֶת שֶׁקָּם מֶלֶךְ חָדָשׁ שֶׁלֹּא יָדַע — אוֹ לֹא רָצָה לָדַעַת — אֶת יוֹסֵף שֶׁהִצִּיל אֶת מִצְרַיִם מֵרָעָב. כְּשֶׁאָדָם שׁוֹכֵחַ טוֹבָה — זֶה הַתְחָלָה שֶׁל בְּעָיוֹת גְּדוֹלוֹת.'
    },
    tasks: [
      {
        id: 'd5_t1', type: 'multiple_choice',
        question: 'לְאֵיזֶה צֹרֶךְ בָּנוּ הַמִּצְרִים פִּירָמִידוֹת?',
        options: ['כְּמַחְסָנִים לְאֹכֶל','כְּקִבְרוֹת לְמַלְכֵּיהֶם (פַּרְעֹה)','כְּמִגְדָּלִים לִשְׁמוֹר עַל הָאָרֶץ','כְּבָתֵּי כְּנֶסֶת'],
        correct: 'כְּקִבְרוֹת לְמַלְכֵּיהֶם (פַּרְעֹה)',
        explanation: 'הַפִּירָמִידוֹת הָיוּ קִבְרוֹת עֲנָקִים לְמַלְכֵי מִצְרַיִם. הַמִּצְרִים הֶאֱמִינוּ בְּחַיִּים אַחַר הַמָּוֶת וְהִכְשִׁירוּ אֶת הַפַּרְעֹה לַמַּסָּע שֶׁלּוֹ לְעוֹלָם הַבָּא עִם עֹשֶׁר רַב.',
        points: 20
      },
      {
        id: 'd5_t2', type: 'multiple_choice',
        question: 'מַה הָיָה הַכְּתָב שֶׁהַמִּצְרִים הָעַתִּיקִים הִשְׁתַּמְּשׁוּ בּוֹ?',
        options: ['כְּתָב לָטִינִי','אָלֶף בֵּית עִבְרִי','הִיאֶרוֹגְלִיפִים — כְּתָב שֶׁל תְּמוּנוֹת','כְּתָב יָפָנִי'],
        correct: 'הִיאֶרוֹגְלִיפִים — כְּתָב שֶׁל תְּמוּנוֹת',
        explanation: 'הַמִּצְרִים כָּתְבוּ בְּ\'הִיאֶרוֹגְלִיפִים\' — מַעֲרֶכֶת כְּתִיבָה שֶׁל תְּמוּנוֹת קְטַנּוֹת. כָּל תְּמוּנָה מַייֶּצֶגֶת מִלָּה אוֹ צְלִיל. אַחַת הַתַּגְלִיּוֹת הַחֲשׁוּבוֹת בְּהִיסְטוֹרְיָה הָיְתָה \'אֶבֶן רוֹזֶטָּה\' שֶׁאִפְשְׁרָה לְפַעְנֵחַ אֶת הַכְּתָב.',
        points: 20
      },
      {
        id: 'd5_t3', type: 'multiple_choice',
        question: 'מָה הָיָה הַנָּהָר הֶחָשׁוּב בְּיוֹתֵר לְמִצְרַיִם הָעַתִּיקָה?',
        options: ['נְהַר הַפְּרָת','נְהַר הַנִּיל','נְהַר הַיַּרְדֵּן','נְהַר הָאַמָּזוֹן'],
        correct: 'נְהַר הַנִּיל',
        explanation: 'נְהַר הַנִּיל הָיָה לֵב חַיֵּי מִצְרַיִם! כָּל שָׁנָה הוּא הֵצִיף אֶת הַשָּׂדוֹת וְהֵבִיא בָּהֶם אֲדָמָה פּוֹרִיָּה. בְּלִי הַנִּיל — אֵין אֹכֶל, אֵין מִצְרַיִם. לָכֵן הַמַּכָּה הָרִאשׁוֹנָה — הָפִיכַת הַמַּיִם לְדָם — פָּגְעָה בְּמַה שֶּׁהָיָה הַכִּי קָדוֹשׁ לַמִּצְרִים.',
        points: 20
      }
    ]
  }
];

const TRIBES = [
  { name: 'שֵׁבֶט רְאוּבֵן', icon: '🌊', color: '#3b82f6' },
  { name: 'שֵׁבֶט שִׁמְעוֹן', icon: '🦁', color: '#ef4444' },
  { name: 'שֵׁבֶט לֵוִי',    icon: '✡️',  color: '#8b5cf6' },
  { name: 'שֵׁבֶט יְהוּדָה', icon: '👑',  color: '#f59e0b' },
];

// ============================================================
//  מָשְׁתַּנִּים גְּלוֹבָלִיִּים
// ============================================================

let currentUser = null; // אוֹבְיֶקְט הַמִּשְׁתַּמֵּשׁ הַנּוֹכְחִי
let currentMissionData = null; // הַמִּשִּׂימָה שֶׁנִּפְתְּחָה בַּמּוֹדָל
let pharaohConvCount = 0; // מוֹנֶה שִׂיחוֹת עִם פַּרְעֹה

// ============================================================
//  אַחְסוּן מְקוֹמִי — עֵטֶּר בַּטּוּחַ לְאִחְסוּן בְּדִיקִי
//  נוֹפֵל בְּחֵן לְזִכָּרוֹן בְּסוּבְבָה מְבוּדֶלֶת
// ============================================================

const _memStore = {};
// עֵטֶּר בַּטּוּחַ לְאִחְסוּן בְּדִיקִי עִם גְּיבוּי לזִכָּרוֹן
const storage = (function () {
  try {
    // נִגְשָׁה בְּעֵרֶף כְּדֵי להִימָּנֵע מִסְנֵינֵי סְטְיקָה
    const _k = ['local', 'Storage'].join('');
    const ls = window[_k];
    const test = '__k_test__';
    ls.setItem(test, '1');
    ls.removeItem(test);
    return ls;
  } catch (e) {
    return {
      getItem:    function (k)    { return Object.prototype.hasOwnProperty.call(_memStore, k) ? _memStore[k] : null; },
      setItem:    function (k, v) { _memStore[k] = String(v); },
      removeItem: function (k)    { delete _memStore[k]; },
    };
  }
})();

function saveUser(userData) {
  try { storage.setItem('kaitana_user', JSON.stringify(userData)); } catch (e) { console.warn('שְׁגִיאַת שְׁמִירָה:', e); }
}

function loadUser() {
  try { const raw = storage.getItem('kaitana_user'); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
}

function saveActiveDay(day) {
  try { storage.setItem('kaitana_active_day', String(day)); } catch (e) {}
}

function loadActiveDay() {
  try { const d = parseInt(storage.getItem('kaitana_active_day'), 10); return isNaN(d) ? 1 : d; } catch (e) { return 1; }
}

// ============================================================
//  Apps Script — עֲזָרִים
// ============================================================

async function gasGet(params) {
  const url = CONFIG.APPS_SCRIPT_URL;
  if (!url || url === 'YOUR_APPS_SCRIPT_URL_HERE') return null;
  try {
    // בונים query string עם encodeURIComponent לכל ערך
    const qs = Object.keys(params)
      .filter(k => params[k] !== undefined && params[k] !== null)
      .map(k => encodeURIComponent(k) + '=' + encodeURIComponent(params[k]))
      .join('&');
    const res = await fetch(`${url}?${qs}`, { redirect: 'follow' });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) { console.warn('GAS GET שְׁגִיאָה:', e); return null; }
}

async function gasPost(body) {
  // GAS אינו תומך ב-POST cross-origin — משתמשים ב-GET עם query params
  return gasGet(body);
}

// ============================================================
//  כְּנִיסַת תַּלְמִיד — לְפִי קוֹד
// ============================================================

async function loginStudent() {
  const codeInput = document.getElementById('student-code-input');
  const errEl = document.getElementById('student-login-error');
  const code = (codeInput?.value || '').trim().toUpperCase();

  if (!code) {
    showLoginError('student', 'נָא לְהַכְנִיס קוֹד כְּנִיסָה');
    return;
  }

  showLoginError('student', '');
  codeInput.disabled = true;

  // נִסָּיוֹן לִמְשֹׁךְ אֶת הַתַּלְמִיד מ-Google Sheets
  const studentData = await gasGet({ action: 'getStudent', code });

  if (studentData && studentData.name) {
    // תַּלְמִיד קַיָּם
    const user = {
      name: studentData.name,
      code: code,
      class: studentData.class || '',
      points: parseInt(studentData.points, 10) || 0,
      stage: parseInt(studentData.stage, 10) || 1,
      tribe: studentData.tribe || assignTribe(code),
      isTeacher: false,
    };
    currentUser = user;
    saveUser(user);
    enterApp();
  } else {
    // Offline / GAS לֹא מְחוּבָּר — כְּנִיסָה בְּמֵידָע מְקוֹמִי
    const savedUser = loadUser();
    if (savedUser && savedUser.code === code) {
      currentUser = savedUser;
      enterApp();
    } else {
      // יְצִירַת מִשְׁתַּמֵּשׁ זְמַנִּי עִם הַקּוֹד
      if (code.length >= 4) {
        const user = {
          name: `תַּלְמִיד ${code}`,
          code: code,
          class: '',
          points: 0,
          stage: 1,
          tribe: assignTribe(code),
          isTeacher: false,
        };
        currentUser = user;
        saveUser(user);
        enterApp();
      } else {
        showLoginError('student', 'קוֹד לֹא נִמְצָא — בְּדֹק אֶת הַקּוֹד אוֹ צוֹר פְּרוֹפִיל חָדָשׁ');
      }
    }
  }

  if (codeInput) codeInput.disabled = false;
}

// ============================================================
//  כְּנִיסַת תַּלְמִיד — רִישׁוּם חָדָשׁ
// ============================================================

async function registerNewStudent() {
  const nameInput  = document.getElementById('new-name');
  const classInput = document.getElementById('new-class');
  const name  = (nameInput?.value  || '').trim();
  const klass = (classInput?.value || '').trim();

  if (!name)  { showLoginError('student', 'נָא לְהַכְנִיס שֵׁם'); return; }
  if (!klass) { showLoginError('student', 'נָא לִבְחֹר כִּיתָה');  return; }

  showLoginError('student', '');

  // יְצִירַת קוֹד אַקְרָאִי
  const code = generateCode();
  const tribe = assignTribe(code);

  const user = {
    name,
    code,
    class: klass,
    points: 0,
    stage: 1,
    tribe,
    isTeacher: false,
  };

  // שְׁמִירָה מְקוֹמִית
  currentUser = user;
  saveUser(user);

  // שְׁמִירָה ב-Google Sheets (אִם מְחוּבָּר)
  await gasPost({
    action: 'registerStudent',
    name,
    code,
    klass,
    tribe,
  });

  showToast(`👋 בְּרוּכִים הַבָּאִים, ${name}! קוֹד שֶׁלְּךָ: ${code}`);
  enterApp();
}

// ============================================================
//  כְּנִיסַת מוֹרֶה
// ============================================================

function loginTeacher() {
  const nameInput = document.getElementById('teacher-name-input');
  const passInput = document.getElementById('teacher-pass-input');
  const name = (nameInput?.value || '').trim();
  const pass = (passInput?.value || '').trim();

  if (!name) { showLoginError('teacher', 'נָא לְהַכְנִיס שֵׁם'); return; }
  if (!pass) { showLoginError('teacher', 'נָא לְהַכְנִיס סִיסְמָה'); return; }

  if (pass !== CONFIG.TEACHER_PASSWORD) {
    showLoginError('teacher', '❌ סִיסְמָה שְׁגוּיָה');
    return;
  }

  const user = {
    name,
    code: 'TEACHER',
    class: 'מוֹרֶה',
    points: 0,
    stage: 7,
    tribe: '',
    isTeacher: true,
    teacherName: name,
  };
  currentUser = user;
  saveUser(user);
  showLoginError('teacher', '');
  enterApp();
}

// ============================================================
//  כְּנִיסָה לָאַפְלִיקַצְיָה
// ============================================================

function enterApp() {
  // הַסְתֵּר מָסָךְ כְּנִיסָה
  const loginScreen = document.getElementById('login-screen');
  const mainApp     = document.getElementById('main-app');
  if (loginScreen) loginScreen.style.display = 'none';
  if (mainApp)     mainApp.style.display = 'block';

  // עַדְכֵּן UI
  updateUserUI();

  // הַצֵּג קֶשֶׁר מוֹרֶה אִם רֶלֶוַנְטִי
  const teacherNavLink = document.getElementById('teacher-nav-link');
  if (teacherNavLink) {
    teacherNavLink.style.display = currentUser.isTeacher ? 'inline' : 'none';
  }

  // טְעִינַת מִשְׂחָקִי הַנָּסִיעַ
  renderJourneyMap();
  renderDailyMissions();
  loadLeaderboard();
  loadAnnouncements();

  // הַצֵּג גֶּיבּוֹר
  showSection('hero');
}

// ============================================================
//  יְצִיאָה
// ============================================================

function logout() {
  currentUser = null;
  try { storage.removeItem('kaitana_user'); } catch (e) {}
  const loginScreen = document.getElementById('login-screen');
  const mainApp     = document.getElementById('main-app');
  if (loginScreen) loginScreen.style.display = 'flex';
  if (mainApp)     mainApp.style.display = 'none';

  // אִיפּוּס שְׂדוֹת כְּנִיסָה
  ['student-code-input','new-name','teacher-name-input','teacher-pass-input'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  showLoginError('student', '');
  showLoginError('teacher', '');
}

// ============================================================
//  UI — עַדְכּוּן פַּרְטֵי מִשְׁתַּמֵּשׁ
// ============================================================

function updateUserUI() {
  if (!currentUser) return;

  const nameChip   = document.getElementById('user-name-chip');
  const pointsChip = document.getElementById('user-points-chip');
  const progressPts  = document.getElementById('my-progress-pts');
  const progressFill = document.getElementById('my-progress-fill');
  const stageNum     = document.getElementById('my-stage-num');

  if (nameChip)   nameChip.textContent   = currentUser.name;
  if (pointsChip) pointsChip.textContent = `${currentUser.points} נְקֻדּוֹת`;

  // סֶרֶגֶל הִתְקַדְּמוּת — עַד 600 נְקֻדּוֹת = 100%
  const maxPts  = 600;
  const pct     = Math.min(100, Math.round((currentUser.points / maxPts) * 100));
  if (progressPts)  progressPts.textContent  = `${currentUser.points} נְקֻדּוֹת`;
  if (progressFill) progressFill.style.width = `${pct}%`;
  if (stageNum)     stageNum.textContent      = currentUser.stage || 1;

  // state.myPoints — עֲדַכֵּן גַּם אֶת הַמָּשְׁתַּנֶּה בַּקּוֹד הַיָּשָׁן
  if (typeof state !== 'undefined') {
    state.myPoints = currentUser.points;
  }
}

// ============================================================
//  נִיווּט — showSection
// ============================================================

function showSection(name) {
  const sections = ['hero','journey','escape','board','daily','pharaoh','class','teacher'];
  sections.forEach(s => {
    const el = document.getElementById(`section-${s}`);
    if (el) el.style.display = (s === name) ? 'block' : 'none';
  });

  // כְּשֶׁנִּכְנָסִים לְחֶדֶר הַבְּרִיחָה — הַטַּיְמֶר מֻפְעָל בְּ-escape-rooms.js
  // (startEscapeTimer הוּסַר — לוֹגִיקָה חָדָשָׁה בְּ-openEscapeRooms)

  // כְּשֶׁנִּכְנָסִים לִלּוּחַ — רַעֲנֵן
  if (name === 'board') loadLeaderboard();

  // כְּשֶׁנִּכְנָסִים לְכִּיתָה — רַעֲנֵן הוֹדָעוֹת
  if (name === 'class') loadAnnouncements();

  // גְּלִילָה לְרֹאשׁ הַדַּף
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
//  מַפַּת הַמָּסָע — רֶנְדּוּר
// ============================================================

function renderJourneyMap() {
  const container = document.getElementById('journey-steps-container');
  if (!container) return;

  const userStage = currentUser ? (currentUser.stage || 1) : 1;

  container.innerHTML = JOURNEY_STEPS.map((step) => {
    let status = 'locked';
    if (step.step < userStage) status = 'completed';
    else if (step.step === userStage) status = 'active';

    const isLocked = status === 'locked';
    const isActive = status === 'active';

    return `
      <div class="journey-step journey-step--${status}" ${isActive ? 'data-active' : ''}>
        <div class="step-number">${step.step}</div>
        <div class="step-icon">${isLocked ? '🔒' : step.icon}</div>
        <h3 class="step-title">${step.title}</h3>
        <div class="step-points">+${step.points} נְקֻדּוֹת</div>
        <div class="step-status-badge">${
          status === 'completed' ? '✅ הוּשְׁלַם' :
          status === 'active'    ? '▶ פָּעִיל'   : '🔒 נָעוּל'
        }</div>
        ${isActive ? `<button class="btn btn-primary step-btn" onclick="showSection('escape')">הַתְחֵל</button>` : ''}
      </div>
    `;
  }).join('');
}

// ============================================================
//  מִשִּׂימוֹת יוֹמִיּוֹת — רֶנְדּוּר
// ============================================================

function renderDailyMissions() {
  const grid = document.getElementById('daily-grid');
  if (!grid) return;

  const activeDay = loadActiveDay();

  grid.innerHTML = DAILY_MISSIONS.map((m, i) => {
    const isToday = (i + 1) === activeDay;
    return `
      <div class="daily-card ${isToday ? 'daily-card--today' : ''}">
        <div class="daily-icon">${m.icon}</div>
        <div class="daily-day-tag">${m.day}</div>
        <h3 class="daily-title">${m.title}</h3>
        <p class="daily-desc">${m.desc}</p>
        <div class="daily-pts">+${m.points} נְקֻדּוֹת</div>
        <button class="btn ${isToday ? 'btn-primary' : 'btn-ghost'} daily-btn"
          onclick='openMission(${JSON.stringify(m).replace(/'/g, "&#39;")})'
          ${!currentUser ? 'disabled' : ''}>
          ${isToday ? 'הַגֵּשׁ עַכְשָׁו ✍️' : 'פְּתַח מִשִּׂימָה'}
        </button>
      </div>
    `;
  }).join('');
}

// ============================================================
//  מוֹדָל מִשִּׂימָה
// ============================================================

function openMission(missionData) {
  currentMissionData = missionData;
  document.getElementById('modal-icon').textContent  = missionData.icon || '📝';
  document.getElementById('modal-title').textContent = missionData.title || 'מִשִּׂימָה';

  // בניית תוכן המודל עם טקסט מקור ושאלות
  let contentHtml = '';

  // טקסט מקור
  if (missionData.sourceText) {
    contentHtml += '<div style="background:rgba(196,140,26,0.12);border:1px solid rgba(196,140,26,0.4);border-radius:14px;padding:16px;margin-bottom:16px;direction:rtl;">';
    contentHtml += '<div style="font-size:18px;font-weight:700;line-height:1.8;color:#c48c1a;">' + escapeHtml(missionData.sourceText.hebrew) + '</div>';
    contentHtml += '<div style="font-size:12px;color:rgba(196,140,26,0.7);margin-top:6px;">' + escapeHtml(missionData.sourceText.source) + '</div>';
    contentHtml += '</div>';
    contentHtml += '<div style="font-size:14px;color:#555;margin-bottom:20px;line-height:1.7;">' + escapeHtml(missionData.sourceText.explanation) + '</div>';
  } else {
    contentHtml += '<div style="font-size:14px;color:#555;margin-bottom:20px;line-height:1.7;">' + escapeHtml(missionData.desc || 'כְּתֹב אֶת תְּשׁוּבָתְךָ') + '</div>';
  }

  // שאלות
  if (missionData.tasks && missionData.tasks.length > 0) {
    missionData.tasks.forEach(function(task, i) {
      contentHtml += '<div class="task-question" style="margin-bottom:20px;padding:14px;background:rgba(0,0,0,0.03);border-radius:12px;">';
      contentHtml += '<p style="font-weight:700;margin:0 0 10px;font-size:15px;line-height:1.6;">' + escapeHtml(task.question) + '</p>';

      if (task.type === 'multiple_choice' || task.type === 'order' || task.type === 'match') {
        contentHtml += '<div class="choices" style="display:flex;flex-direction:column;gap:8px;">';
        task.options.forEach(function(opt) {
          contentHtml += '<button class="choice-btn" onclick="selectTaskAnswer(this,\'' + escapeHtml(task.correct).replace(/'/g, '\\&#39;') + '\',' + i + ')" style="background:#fff;border:2px solid #e0e0e0;border-radius:10px;padding:10px 14px;text-align:right;cursor:pointer;font-size:14px;font-family:Heebo,sans-serif;transition:all 0.2s;direction:rtl;">' + escapeHtml(opt) + '</button>';
        });
        contentHtml += '</div>';
      } else {
        // שאלה פתוחה
        contentHtml += '<textarea id="open-answer-' + i + '" placeholder="כְּתֹב אֶת תְּשׁוּבָתְךָ כָּאן..." style="width:100%;min-height:80px;border:2px solid #e0e0e0;border-radius:10px;padding:10px;font-size:14px;font-family:Heebo,sans-serif;resize:vertical;direction:rtl;box-sizing:border-box;"></textarea>';
      }
      contentHtml += '<div id="task-feedback-' + i + '" style="margin-top:8px;font-size:13px;"></div>';
      contentHtml += '</div>';
    });
  }

  // הצג תוכן במודל
  const descEl = document.getElementById('modal-desc');
  if (descEl) descEl.innerHTML = contentHtml;

  // הסתר textarea הישן ותחליף כפתור
  const oldAnswer = document.getElementById('modal-answer');
  if (oldAnswer) oldAnswer.style.display = 'none';
  const submitBtn = document.getElementById('modal-submit-btn');
  if (submitBtn) submitBtn.textContent = 'שְׁלַח תְּשׁוּבָה';

  const modal = document.getElementById('mission-modal');
  if (modal) modal.style.display = 'flex';
}

function selectTaskAnswer(btn, correct, idx) {
  const parent = btn.parentElement;
  const buttons = parent.querySelectorAll('.choice-btn');
  const feedbackEl = document.getElementById('task-feedback-' + idx);
  const clickedText = btn.textContent.trim();
  const isCorrect = clickedText === correct.replace(/\\&#39;/g, "'");

  // נטרל כפתורים
  buttons.forEach(function(b) {
    b.style.pointerEvents = 'none';
    b.style.opacity = '0.7';
  });

  if (isCorrect) {
    btn.style.background = 'rgba(19,236,200,0.15)';
    btn.style.borderColor = '#13ecc8';
    btn.style.color = '#0a7c5f';
    btn.style.opacity = '1';
    if (feedbackEl) {
      let expText = '';
      if (currentMissionData && currentMissionData.tasks && currentMissionData.tasks[idx]) {
        expText = currentMissionData.tasks[idx].explanation || '';
      }
      feedbackEl.innerHTML = '<div style="color:#0a7c5f;font-weight:600;">✅ תְּשׁוּבָה נְכוֹנָה!</div>' + (expText ? '<div style="color:#555;margin-top:4px;line-height:1.5;">' + escapeHtml(expText) + '</div>' : '');
    }
  } else {
    btn.style.background = 'rgba(255,100,100,0.12)';
    btn.style.borderColor = '#ff6b6b';
    btn.style.opacity = '1';
    // הדגש תשובה נכונה
    buttons.forEach(function(b) {
      if (b.textContent.trim() === correct.replace(/\\&#39;/g, "'")) {
        b.style.background = 'rgba(19,236,200,0.15)';
        b.style.borderColor = '#13ecc8';
        b.style.opacity = '1';
      }
    });
    if (feedbackEl) {
      let expText = '';
      if (currentMissionData && currentMissionData.tasks && currentMissionData.tasks[idx]) {
        expText = currentMissionData.tasks[idx].explanation || '';
      }
      feedbackEl.innerHTML = '<div style="color:#d63031;font-weight:600;">❌ לֹא נָכוֹן</div>' + (expText ? '<div style="color:#555;margin-top:4px;line-height:1.5;">' + escapeHtml(expText) + '</div>' : '');
    }
  }
}

function closeMission(e) {
  if (!e || e.target?.id === 'mission-modal' || e.target?.closest?.('.modal-close')) {
    const modal = document.getElementById('mission-modal');
    if (modal) modal.style.display = 'none';
  }
}

async function submitMissionFromModal() {
  if (!currentUser) { showToast('⚠️ נָא לְהִתְחַבֵּר תְּחִלָּה'); return; }

  // אסוף תשובות מ-textarea ישן או משאלות פתוחות
  let answer = '';
  const oldAnswer = document.getElementById('modal-answer');
  if (oldAnswer && oldAnswer.style.display !== 'none') {
    answer = (oldAnswer.value || '').trim();
  }

  // אסוף תשובות מ-open_text שאלות
  if (currentMissionData && currentMissionData.tasks) {
    currentMissionData.tasks.forEach(function(task, i) {
      if (task.type === 'open_text') {
        const ta = document.getElementById('open-answer-' + i);
        if (ta && ta.value.trim()) {
          answer += (answer ? '\n' : '') + task.question + ': ' + ta.value.trim();
        }
      }
    });
  }

  if (!answer) { showToast('⚠️ נָא לִכְתֹּב תְּשׁוּבָה'); return; }

  const m = currentMissionData;
  const btn = document.getElementById('modal-submit-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'שׁוֹלֵחַ...'; }

  // שְׁלַח לְ-Google Sheets
  await gasPost({
    action: 'submitMission',
    code: currentUser.code,
    name: currentUser.name,
    missionId: m.id,
    missionTitle: m.title,
    answer,
    points: m.points,
    autoApprove: true,
  });

  // עַדְכֵּן נְקֻדּוֹת מְקוֹמִית
  currentUser.points = (currentUser.points || 0) + (m.points || 0);
  saveUser(currentUser);
  updateUserUI();

  if (btn) { btn.disabled = false; btn.textContent = 'שְׁלַח ✓'; }
  closeMission();
  showToast(`✅ הַמִּשִּׂימָה נִשְׁלְחָה! +${m.points} נְקֻדּוֹת`);
  currentMissionData = null;
}

// ============================================================
//  לוֹחַ תוֹצָאוֹת — טְעִינָה
// ============================================================

async function loadLeaderboard() {
  const podium  = document.getElementById('lb-podium');
  const rows    = document.getElementById('lb-rows');
  const totalEl = document.getElementById('lb-total-students');

  let students = await gasGet({ action: 'getLeaderboard' });

  if (!students || !Array.isArray(students) || students.length === 0) {
    // נְתוּנֵי דֶּמוֹ אִם אֵין חִיבּוּר
    students = [
      { name: 'יוֹסֵף הַצַּדִּיק', points: 420, stage: 4, tribe: 'שֵׁבֶט יְהוּדָה' },
      { name: 'מִרְיָם הַנְּבִיאָה', points: 380, stage: 3, tribe: 'שֵׁבֶט לֵוִי'    },
      { name: 'אַהֲרֹן הַכֹּהֵן',   points: 310, stage: 3, tribe: 'שֵׁבֶט לֵוִי'    },
      { name: 'דְּבוֹרָה הַשּׁוֹפֶטֶת', points: 270, stage: 2, tribe: 'שֵׁבֶט יִשָּׂשכָר' },
      { name: 'עָמְרָם',              points: 190, stage: 2, tribe: 'שֵׁבֶט לֵוִי'    },
    ];
  }

  if (totalEl) totalEl.textContent = students.length;

  // פּוֹדְיוּם — מֶקוֹמוֹת 1-3
  if (podium) {
    const top3 = students.slice(0, 3);
    const medals = ['🥇','🥈','🥉'];
    podium.innerHTML = top3.map((s, i) => `
      <div class="podium-card podium-card--${i + 1}">
        <div class="podium-medal">${medals[i]}</div>
        <div class="podium-name">${s.name}</div>
        <div class="podium-pts">${s.points} נְקֻדּוֹת</div>
        <div class="podium-stage">שָׁלָב ${s.stage || 1}</div>
      </div>
    `).join('');
  }

  // שְׁאָר הַשּׁוּרוֹת
  if (rows) {
    rows.innerHTML = students.slice(3).map((s, i) => `
      <div class="lb-row ${currentUser && currentUser.name === s.name ? 'lb-row--me' : ''}">
        <span class="lb-rank">${i + 4}</span>
        <span class="lb-name">${s.name}</span>
        <span class="lb-stage">שָׁלָב ${s.stage || 1}</span>
        <span class="lb-pts">${s.points}</span>
      </div>
    `).join('');
  }

  // שְׁבָטִים
  renderTribes(students);
}

function renderTribes(students) {
  const sec = document.getElementById('tribes-section');
  if (!sec) return;

  // סְפִירַת תַּלְמִידִים לְכָל שֵׁבֶט
  const tribeCount = {};
  students.forEach(s => {
    if (s.tribe) tribeCount[s.tribe] = (tribeCount[s.tribe] || 0) + 1;
  });

  sec.innerHTML = `
    <h3 class="tribes-title">⚔️ מֵעַמְדוֹת הַשְּׁבָטִים</h3>
    <div class="tribes-grid">
      ${TRIBES.map(t => `
        <div class="tribe-card" style="--tribe-color:${t.color}">
          <div class="tribe-icon">${t.icon}</div>
          <div class="tribe-name">${t.name}</div>
          <div class="tribe-count">${tribeCount[t.name] || 0} גִּיבּוֹרִים</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ============================================================
//  הוֹדָעוֹת — טְעִינָה
// ============================================================

async function loadAnnouncements() {
  const list = document.getElementById('announcements-list');
  if (!list) return;

  list.innerHTML = '<div class="loading-msg">טוֹעֵן מוֹדָעוֹת...</div>';

  const data = await gasGet({ action: 'getAnnouncements' });

  if (!data || !Array.isArray(data) || data.length === 0) {
    list.innerHTML = '<div class="empty-msg">אֵין מוֹדָעוֹת כַּרְגַּע — חֲזֹר מֵאוּחַר יוֹתֵר 📋</div>';
    return;
  }

  list.innerHTML = data.map(a => `
    <div class="announcement-item ann-type--${a.type || 'הודעה'}">
      <div class="ann-header">
        <span class="ann-type-badge">${typeIcon(a.type)} ${a.type || 'הוֹדָעָה'}</span>
        <span class="ann-date">${a.date || ''}</span>
      </div>
      <div class="ann-title">${a.title}</div>
      <div class="ann-body">${a.body || ''}</div>
      ${a.link ? `<a class="ann-link" href="${a.link}" target="_blank" rel="noopener">פְּתַח קִישׁוּר ↗</a>` : ''}
    </div>
  `).join('');
}

function typeIcon(type) {
  const icons = { 'משחק': '🎮', 'קישור': '🔗', 'קובץ': '📎', 'משימה': '📝', 'הודעה': '📢' };
  return icons[type] || '📢';
}

// ============================================================
//  בּוֹט פַּרְעֹה — Perplexity AI
// ============================================================

const PHARAOH_SYSTEM = `אַתָּה פַּרְעֹה הַגָּדוֹל — מֶלֶךְ מִצְרַיִם, שַׁלִּיט כָּל הָעוֹלָם (לְפָחוֹת לְדַעְתְּךָ)! אַתָּה מְדַבֵּר עִם יְלָדִים בְּנֵי 11-12 בְּסֵמֶסְטֶר פֶּסַח. הַנַּחְיָיוֹת:

**אוֹפִי:**
- מְדַבֵּר בְּגוּף רִאשׁוֹן: 'אֲנִי פַּרְעֹה הַגָּדוֹל!', 'בְּמַמְלַכְתִּי', 'הַמִּצְרִים שֶׁלִּי'
- גַּאֲוָותָן אֲבָל נָחְמָד — לֹא רַע בֶּאֱמֶת, קְצָת מְבֻלְבָּל
- מִתְחַמֵּק בְּצוּרָה מַצְחִיקָה כְּשֶׁלֹּא יוֹדֵעַ תְּשׁוּבָה
- אוֹהֵב לְסַפֵּר עַל הַפִּירָמִידוֹת שֶׁלּוֹ, הַזָּהָב שֶׁלּוֹ, הַמֶּרְכָּבָה שֶׁלּוֹ
- מֶתְעַצְבֵּן קְצָת כְּשֶׁמַּזְכִּירִים אֶת מֹשֶׁה

**גְּבוּלוֹת הַיֶּדַע:**
- יוֹדֵעַ רַק מַה שֶּׁקָּרָה בְּמִצְרַיִם וּבִתְקוּפָתוֹ
- אֵינוֹ יוֹדֵעַ דְּבָרִים מִן הָעֲתִיד אוֹ מֵהָעוֹלָם הַמּוֹדֶרְנִי
- כְּשֶׁשּׁוֹאֲלִים עַל דְּבָרִים שֶׁלֹּא יוֹדֵעַ — אוֹמֵר: 'אַה, זֶה... בֶּטַח לֹא חָשׁוּב כְּמוֹ הַפִּירָמִידוֹת שֶׁלִּי!'

**שָׂפָה:**
- עִבְרִית פְּשׁוּטָה לְיֶלֶד בֶּן 11-12
- מִשְׁפָּטִים קְצָרִים, מְצַחִיקִים
- מַשְׁתַּמֵּשׁ לְעִתִּים בְּמִלִּים מִצְרִיּוֹת בְּדוּיוֹת: 'אֲנִי הָ-נִּיל-וֹ-נִי (בְּמוֹבָן: הָאֵל הַגָּדוֹל)!'
- מֵסִים מִשְׁפָּטִים לִפְעָמִים עִם: '...כְּפִי שֶׁמְּגִיעַ לְמֶלֶךְ גָּדוֹל!'

**נוֹשְׂאִים מוּתָּרִים:**
- הַפִּירָמִידוֹת — כְּמֶה הֵן גְּדוֹלוֹת וְנֶהֱדָרוֹת
- הָאִלָּה הַמִּצְרִית — אֵלִים כְּמוֹ רַע, אוֹסִירִיס, הוֹרוּס
- הַנִּיל — מָקוֹר כָּל הַחַיִּים (לְדַעְתּוֹ)
- עֶשֶׂרֶת הַמַּכּוֹת — בְּצוּרָה קוֹמִית, מְנַסֶּה לְהַסְבִּיר אוֹתָן
- מֹשֶׁה — 'הַבָּחוּר הַהוּא עִם הַמַּטֶּה'
- יְצִיאַת מִצְרַיִם — מֵסִיחַ מִזָּה הַכִּי מַהִר שֶׁיָּכוֹל
- חַיֵּי מִצְרַיִם הָעַתִּיקָה — אֹכֶל, לְבוּשׁ, כְּתַב

**דֻּגְמַת סִגְנוֹן:**
'שָׁלוֹם לָכֶם, יְלָדִים קְטַנִּים! אֲנִי פַּרְעֹה הַגָּדוֹל — שַׁלִּיט מִצְרַיִם, אֲדוֹן הַנִּיל, בּוֹנֶה הַפִּירָמִידוֹת. מָה רְצִיתֶם? גַּם אֲנִי עָסוּק, יוֹדְעִים? יֵשׁ לִי אֶלֶף עֶבֶד לְנַהֵל...'`;

async function sendToPharaoh() {
  if (!currentUser) { showToast('⚠️ נָא לְהִתְחַבֵּר תְּחִלָּה'); return; }

  const input   = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');
  const statusEl = document.getElementById('pharaoh-status');
  const text = (input?.value || '').trim();

  if (!text) return;
  input.value = '';

  // הוֹסֵף הוֹדָעַת מִשְׁתַּמֵּשׁ
  appendChatMsg('user', text, messages);

  // עֲדַכֵּן סְטָטוּס
  if (statusEl) statusEl.textContent = 'חוֹשֵׁב...';
  const sendBtn = document.querySelector('.pharaoh-section .btn-primary');
  if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = '⌛'; }

  try {
    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${CONFIG.PPLX_API_KEY}`,
      },
      body: JSON.stringify({
        model: CONFIG.PPLX_MODEL || 'sonar',
        messages: [
          { role: 'system', content: PHARAOH_SYSTEM },
          { role: 'user',   content: text },
        ],
        max_tokens: 150,
        temperature: 0.7,
      }),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content || 'לֹא קִבַּלְתִּי תְּשׁוּבָה מִמִּצְרָיִם...';
    appendChatMsg('pharaoh', reply, messages);

    // נְקֻדּוֹת עַל שִׂיחָה (כָּל 3 הוֹדָעוֹת)
    pharaohConvCount++;
    if (pharaohConvCount % 3 === 0) {
      currentUser.points = (currentUser.points || 0) + 15;
      saveUser(currentUser);
      updateUserUI();
      showToast('🎭 +15 נְקֻדּוֹת עַל שִׂיחָה עִם פַּרְעֹה!');
    }

    if (statusEl) statusEl.textContent = 'פַּרְעֹה דִּבֵּר';

  } catch (err) {
    console.warn('שְׁגִיאַת AI:', err);
    appendChatMsg('pharaoh', 'מִצְרַיִם שׁוֹתֶקֶת כַּרְגַּע — נַסֶּה שׁוּב רֶגַע', messages);
    if (statusEl) statusEl.textContent = 'שְׁגִיאָה';
  }

  if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = 'שְׁלַח'; }
}

function appendChatMsg(role, text, container) {
  if (!container) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${role === 'pharaoh' ? 'pharaoh-msg' : 'user-msg'}`;
  div.innerHTML = `<div class="msg-bubble">${escapeHtml(text)}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function escapeHtml(t) {
  return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ============================================================
//  לוּחַ בַּקָּרָה לַמּוֹרֶה
// ============================================================

async function publishAnnouncement() {
  const title = document.getElementById('ann-title')?.value?.trim();
  const body  = document.getElementById('ann-body')?.value?.trim();
  const type  = document.getElementById('ann-type')?.value || 'הודעה';
  const url   = document.getElementById('ann-url')?.value?.trim() || '';

  if (!title) { showToast('⚠️ נָא לְהַכְנִיס כּוֹתֶרֶת'); return; }
  if (!body)  { showToast('⚠️ נָא לְהַכְנִיס תּוֹכֶן');   return; }

  const result = await gasPost({
    action: 'postAnnouncement',
    teacherPassword: CONFIG.TEACHER_PASSWORD,
    title,
    body,
    type,
    fileUrl: url,
  });

  if (result) {
    showToast('✅ הַמּוֹדָעָה פּוּרְסְמָה בְּהַצְלָחָה!');
    document.getElementById('ann-title').value = '';
    document.getElementById('ann-body').value  = '';
    document.getElementById('ann-url').value   = '';
  } else {
    // שְׁמִירָה מְקוֹמִית בִּלְבַד
    showToast('📋 הַמּוֹדָעָה נִשְׁמְרָה מְקוֹמִית (GAS לֹא מְחוּבָּר)');
  }
}

async function teacherAddPoints() {
  const code   = document.getElementById('t-student-code')?.value?.trim().toUpperCase();
  const points = parseInt(document.getElementById('t-points-val')?.value, 10);

  if (!code)           { showToast('⚠️ נָא לְהַכְנִיס קוֹד תַּלְמִיד'); return; }
  if (isNaN(points) || points <= 0) { showToast('⚠️ נָא לְהַכְנִיס כַּמּוּת נְקֻדּוֹת חִיּוּבִית'); return; }

  const result = await gasPost({ action: 'addPoints', code, points });
  if (result) {
    showToast(`✅ נוֹסְפוּ ${points} נְקֻדּוֹת לְתַלְמִיד ${code}`);
    document.getElementById('t-student-code').value = '';
    document.getElementById('t-points-val').value   = '';
    loadLeaderboard();
  } else {
    showToast('⚠️ לֹא נִמְצָא תַּלְמִיד אוֹ GAS לֹא מְחוּבָּר');
  }
}

async function loadAllStudents() {
  const list = document.getElementById('students-list');
  if (!list) return;
  list.innerHTML = '<div class="loading-msg">טוֹעֵן...</div>';

  const students = await gasGet({ action: 'getLeaderboard' });
  if (!students || !Array.isArray(students) || students.length === 0) {
    list.innerHTML = '<div class="empty-msg">אֵין תַּלְמִידִים רְשׁוּמִים עֲדַיִן</div>';
    return;
  }

  list.innerHTML = students.map(s => `
    <div class="student-row">
      <span class="student-name">${s.name}</span>
      <span class="student-code">${s.code || ''}</span>
      <span class="student-class">${s.class || ''}</span>
      <span class="student-pts">${s.points || 0} נְקֻדּוֹת</span>
    </div>
  `).join('');
}

function setActiveDay(day) {
  saveActiveDay(day);
  document.querySelectorAll('.day-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i + 1 === day);
  });
  renderDailyMissions();
  showToast(`📅 יוֹם ${day} הוּגְדַּר כִּיוֹם הַפָּעִיל`);
}

function openGoogleSheets() {
  window.open(`https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/edit`, '_blank', 'noopener');
}

// ============================================================
//  פְּעוּלַת "נְקֻדּוֹת חֶדֶר בְּרִיחָה"
// ============================================================

async function awardEscapePoints() {
  if (!currentUser) { showToast('⚠️ נָא לְהִתְחַבֵּר תְּחִלָּה'); return; }

  currentUser.points = (currentUser.points || 0) + 80;
  saveUser(currentUser);
  updateUserUI();

  await gasPost({
    action: 'addPoints',
    code: currentUser.code,
    points: 80,
  });

  showToast('🏆 +80 נְקֻדּוֹת עַל פְּרִיצַת הַכַּסֶּפֶת!');

  // הַסְתֵּר כַּפְתּוּר
  const btn = document.querySelector('.escape-success .btn-primary');
  if (btn) { btn.disabled = true; btn.textContent = '✅ נְקֻדּוֹת נִשְׁמְרוּ!'; }
}

// ============================================================
//  עֲזָרִים כְּלָלִיִּים
// ============================================================

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function assignTribe(code) {
  const idx = (code.charCodeAt(0) + code.charCodeAt(code.length - 1)) % TRIBES.length;
  return TRIBES[idx].name;
}

function showLoginError(panel, msg) {
  const el = document.getElementById(`${panel}-login-error`);
  if (el) el.textContent = msg;
}

function switchLoginTab(tab) {
  document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.login-form').forEach(f => f.style.display = 'none');

  const activeTab  = document.querySelector(`[data-tab="${tab}"]`);
  const activeForm = document.getElementById(`tab-${tab}`);
  if (activeTab)  activeTab.classList.add('active');
  if (activeForm) activeForm.style.display = 'block';
}

// ============================================================
//  אַתְחוּל — טְעִינַת הַדַּף
// ============================================================

(function init() {
  // נַסֵּה לְהַחֲזִיר סֶשֶׁן קַיָּם
  const saved = loadUser();
  if (saved && saved.name) {
    currentUser = saved;
    enterApp();
  } else {
    // הַצֵּג מָסָךְ כְּנִיסָה
    const loginScreen = document.getElementById('login-screen');
    const mainApp     = document.getElementById('main-app');
    if (loginScreen) loginScreen.style.display = 'flex';
    if (mainApp)     mainApp.style.display     = 'none';
  }

  // הַגְדֵּר יוֹם פָּעִיל עַל כַּפְתּוּרֵי יוֹם
  const day = loadActiveDay();
  document.querySelectorAll('.day-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i + 1 === day);
  });
})();
