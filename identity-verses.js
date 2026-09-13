// ==========================================================================
// Who I Am, What I Have, and What I Can Do in Christ
// A 140-Passage New Testament Guide for Reading in the New Living Translation (NLT)
// ==========================================================================

const COMPACT_CONFESSION = "I belong to Jesus Christ. By faith, I am born of God, forgiven, reconciled, justified, adopted, and made new. I am united with Christ, indwelt and sealed by the Holy Spirit, and included in God’s people. I am not condemned, abandoned, or separated from God’s love. I am God’s workmanship, called to holiness, good works, loving service, and witness. Christ is my life, strength, wisdom, righteousness, peace, and hope. God is working in me, keeping me, transforming me, and bringing me toward final glory.";

const IDENTITY_SECTIONS = [
  { id: 'sec1', num: 1, title: 'New life and new creation', range: '1–14' },
  { id: 'sec2', num: 2, title: 'Acceptance, forgiveness, and justification', range: '15–28' },
  { id: 'sec3', num: 3, title: 'Adoption, belonging, and God’s family', range: '29–42' },
  { id: 'sec4', num: 4, title: 'Union with Christ and spiritual position', range: '43–56' },
  { id: 'sec5', num: 5, title: 'God’s love, peace, and security', range: '57–70' },
  { id: 'sec6', num: 6, title: 'The Holy Spirit’s presence and work', range: '71–84' },
  { id: 'sec7', num: 7, title: 'Purpose, calling, and good works', range: '85–98' },
  { id: 'sec8', num: 8, title: 'Spiritual authority, victory, and perseverance', range: '99–112' },
  { id: 'sec9', num: 9, title: 'Community, service, and relationships', range: '113–126' },
  { id: 'sec10', num: 10, title: 'Holiness, hope, inheritance, and future glory', range: '127–140' }
];

const IDENTITY_VERSES = [
  // --- 1. NEW LIFE AND NEW CREATION (1-14) ---
  {
    id: 1,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 1:12–13',
    summary: 'Those who receive Christ and believe in him become God’s children, born of God.',
    declaration: 'I have received Christ and believed in His name; I am born of God and am His beloved child.'
  },
  {
    id: 2,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 3:3–8',
    summary: 'Through the Spirit, a person is born again and receives new spiritual life.',
    declaration: 'Through the Holy Spirit, I have been born again and given brand new spiritual life.'
  },
  {
    id: 3,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 5:24',
    summary: 'Whoever hears Christ and believes the Father has eternal life and has passed from death into life.',
    declaration: 'I have heard Christ and believed the Father; I have eternal life and have passed out of death into life.'
  },
  {
    id: 4,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 6:35–40',
    summary: 'Those who come to Jesus are received, satisfied, and raised to eternal life.',
    declaration: 'I have come to Jesus; I am welcomed, spiritually satisfied, and kept for eternal life.'
  },
  {
    id: 5,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 7:37–39',
    summary: 'Those who believe in Jesus receive the Holy Spirit, pictured as living water.',
    declaration: 'I believe in Jesus; the Holy Spirit flows within me like rivers of living water.'
  },
  {
    id: 6,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 10:27–29',
    summary: 'Christ’s people hear his voice, belong to him, receive eternal life, and are kept secure.',
    declaration: 'I hear the Shepherd’s voice, belong securely to Christ, and no one can snatch me from His hand.'
  },
  {
    id: 7,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 11:25–26',
    summary: 'Whoever believes in Christ lives, even though physical death occurs, and will never ultimately perish.',
    declaration: 'Because I believe in Christ who is the Resurrection and the Life, I will never perish.'
  },
  {
    id: 8,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 14:16–20',
    summary: 'Believers are not abandoned; the Spirit dwells with them and Christ lives in them.',
    declaration: 'I am not an orphan and never abandoned; the Spirit lives with me and Christ dwells in me.'
  },
  {
    id: 9,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 15:1–5',
    summary: 'Believers are branches connected to Christ, the true vine, and bear fruit by remaining in him.',
    declaration: 'I am a living branch connected to Christ the true vine; as I remain in Him, I bear lasting fruit.'
  },
  {
    id: 10,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'John 15:9–17',
    summary: 'Christ’s disciples are loved, called friends, chosen, and appointed to bear lasting fruit.',
    declaration: 'I am deeply loved, chosen by Jesus, called His friend, and appointed to bear enduring fruit.'
  },
  {
    id: 11,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'Romans 6:3–11',
    summary: 'Those united with Christ share in his death and resurrection and are to live a new life.',
    declaration: 'I am united with Christ in His death and resurrection; sin has lost its dominion and I walk in new life.'
  },
  {
    id: 12,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'Romans 8:1–4',
    summary: 'There is no condemnation for those who belong to Christ Jesus; the Spirit brings freedom.',
    declaration: 'There is now no condemnation for me in Christ Jesus; the law of the Spirit has set me free.'
  },
  {
    id: 13,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: '2 Corinthians 5:17',
    summary: 'Anyone who belongs to Christ has become a new person; the old life is gone.',
    declaration: 'I belong to Christ and am a brand-new creation; the old life is gone and new life is here.'
  },
  {
    id: 14,
    secNum: 1,
    secId: 'sec1',
    secTitle: 'New life and new creation',
    ref: 'Galatians 2:20',
    summary: 'The old self has been crucified with Christ, and Christ’s life is now expressed through faith.',
    declaration: 'My old self is crucified with Christ; it is no longer I who live, but Christ who lives in me.'
  },

  // --- 2. ACCEPTANCE, FORGIVENESS, AND JUSTIFICATION (15-28) ---
  {
    id: 15,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Romans 3:21–26',
    summary: 'God declares sinners righteous through faith in Jesus, apart from human achievement.',
    declaration: 'God has declared me righteous through faith in Jesus, completely apart from my performance.'
  },
  {
    id: 16,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Romans 4:5–8',
    summary: 'God counts faith as righteousness and does not count forgiven sin against the believer.',
    declaration: 'God counts my faith as righteousness and never counts forgiven sin against me.'
  },
  {
    id: 17,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Romans 5:1–5',
    summary: 'Being made right by faith brings peace with God, access to grace, hope, and God’s love through the Spirit.',
    declaration: 'Being justified by faith, I have peace with God, direct access to grace, and confident hope.'
  },
  {
    id: 18,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Romans 5:6–11',
    summary: 'Believers are reconciled to God through Christ’s death and are saved through his life.',
    declaration: 'I am reconciled to God through the death of Jesus and am actively saved through His resurrection life.'
  },
  {
    id: 19,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Romans 5:18–19',
    summary: 'Christ’s obedience makes justification and righteous standing available to those who receive him.',
    declaration: 'Through Christ’s perfect obedience, I stand justified and declared righteous before God.'
  },
  {
    id: 20,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Romans 8:31–34',
    summary: 'God is for believers; no charge can successfully stand against those God has justified.',
    declaration: 'God is on my side; no accusation can stand against me because God Himself has justified me.'
  },
  {
    id: 21,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: '1 Corinthians 6:9–11',
    summary: 'Believers have been washed, made holy, and made right in the name of Jesus and by the Spirit.',
    declaration: 'I have been washed clean, sanctified, and justified in the name of the Lord Jesus Christ.'
  },
  {
    id: 22,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: '2 Corinthians 5:18–21',
    summary: 'God reconciles believers to himself through Christ and gives them a ministry of reconciliation.',
    declaration: 'God has reconciled me to Himself and made me the righteousness of God in Christ Jesus.'
  },
  {
    id: 23,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Galatians 3:13–14',
    summary: 'Christ redeems from the curse and brings Abraham’s blessing and the promised Spirit through faith.',
    declaration: 'Christ redeemed me from the curse; Abraham’s blessing and the Holy Spirit are mine through faith.'
  },
  {
    id: 24,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Ephesians 1:7–8',
    summary: 'In Christ believers have redemption through his blood and the forgiveness of sins.',
    declaration: 'In Christ I have redemption through His blood and total forgiveness according to His rich grace.'
  },
  {
    id: 25,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Colossians 1:13–14',
    summary: 'God rescues believers from darkness, transfers them into Christ’s kingdom, and gives redemption.',
    declaration: 'God rescued me from the dominion of darkness and transferred me into the kingdom of His Son.'
  },
  {
    id: 26,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Colossians 2:13–14',
    summary: 'God makes believers alive with Christ, forgives all sins, and cancels the record of debt.',
    declaration: 'God made me alive with Christ, forgave all my sins, and canceled the entire debt that stood against me.'
  },
  {
    id: 27,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: 'Hebrews 10:10–14',
    summary: 'Christ’s offering sanctifies believers and provides a complete basis for approaching God.',
    declaration: 'By Christ’s once-for-all sacrifice, I have been made holy and perfected forever in God’s sight.'
  },
  {
    id: 28,
    secNum: 2,
    secId: 'sec2',
    secTitle: 'Acceptance, forgiveness, and justification',
    ref: '1 John 1:7–9',
    summary: 'Walking in the light brings fellowship, cleansing through Jesus’ blood, and forgiveness after confession.',
    declaration: 'As I walk in the light and confess my sins, the blood of Jesus cleanses me from all unrighteousness.'
  },

  // --- 3. ADOPTION, BELONGING, AND GOD’S FAMILY (29-42) ---
  {
    id: 29,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Matthew 12:48–50',
    summary: 'Whoever does the Father’s will belongs to Jesus’ spiritual family.',
    declaration: 'As I do the will of God, Jesus claims me as His brother and true family.'
  },
  {
    id: 30,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Mark 3:33–35',
    summary: 'Jesus identifies his true family as those who do God’s will.',
    declaration: 'I belong to Jesus’ eternal household; I am part of God’s authentic family.'
  },
  {
    id: 31,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'John 1:12–13',
    summary: 'Faith in Christ gives the status of children of God.',
    declaration: 'Through faith in Christ, I hold the permanent status and dignity of God’s child.'
  },
  {
    id: 32,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Romans 8:14–17',
    summary: 'The Spirit leads believers as God’s children; they are adopted and may call God Father.',
    declaration: 'The Spirit leads me as an adopted son; I boldly call God Abba, Father, and am an heir with Christ.'
  },
  {
    id: 33,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Romans 9:25–26',
    summary: 'Those once outside God’s people are called God’s children through his saving mercy.',
    declaration: 'Though once an outsider, God’s mercy calls me His beloved child.'
  },
  {
    id: 34,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: '2 Corinthians 6:16–18',
    summary: 'God lives among his people, receives them, and promises to be their Father.',
    declaration: 'God lives in me, welcomes me, and is a Father to me as His beloved son.'
  },
  {
    id: 35,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Galatians 3:26–29',
    summary: 'Faith in Christ makes believers God’s children, united in Christ, and heirs of promise.',
    declaration: 'In Christ Jesus I am a child of God through faith and an heir according to the promise.'
  },
  {
    id: 36,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Galatians 4:4–7',
    summary: 'Redemption brings adoption; the Spirit confirms sonship, and the believer becomes an heir.',
    declaration: 'I am no longer a slave to fear, but an adopted son and an heir through God.'
  },
  {
    id: 37,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Ephesians 2:13–19',
    summary: 'Those far away are brought near by Christ and become fellow citizens and members of God’s household.',
    declaration: 'I have been brought near by Christ’s blood; I am a citizen of heaven and member of God’s household.'
  },
  {
    id: 38,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Ephesians 3:14–15',
    summary: 'The whole family in heaven and earth derives its identity from the Father.',
    declaration: 'My ultimate identity and name come from the Father who created heaven and earth.'
  },
  {
    id: 39,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: 'Philippians 2:14–16',
    summary: 'Believers shine as God’s children in a dark world while holding out the word of life.',
    declaration: 'I shine like a star in a dark world, living without complaining and holding out the word of life.'
  },
  {
    id: 40,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: '1 Peter 2:9–10',
    summary: 'Believers are a chosen people, royal priests, holy nation, and God’s special possession.',
    declaration: 'I am chosen, a royal priest, holy, and God’s special possession to declare His marvelous praises.'
  },
  {
    id: 41,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: '1 John 3:1–2',
    summary: 'God’s love makes believers his children now, with a future likeness to Christ.',
    declaration: 'See how lavishly the Father loves me: I am called a child of God right now, and will be like Jesus.'
  },
  {
    id: 42,
    secNum: 3,
    secId: 'sec3',
    secTitle: 'Adoption, belonging, and God’s family',
    ref: '1 John 5:1–5',
    summary: 'Those who believe Jesus is the Christ are born of God and overcome the world through faith.',
    declaration: 'Born of God, I overcome the pressures and temptations of the world through my faith.'
  },

  // --- 4. UNION WITH CHRIST AND SPIRITUAL POSITION (43-56) ---
  {
    id: 43,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'John 6:56–57',
    summary: 'Whoever feeds on Christ remains in him, and Christ remains in that person.',
    declaration: 'I live in deep spiritual union with Christ; I remain in Him and He remains in me.'
  },
  {
    id: 44,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'John 14:23',
    summary: 'The Father and Son make their home with those who love Christ and obey his teaching.',
    declaration: 'The Father and Jesus have made their personal home inside my life.'
  },
  {
    id: 45,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'John 15:4–7',
    summary: 'Remaining in Christ is the source of spiritual fruit, prayer, and effective discipleship.',
    declaration: 'Remaining in Christ is the fountain of all my spiritual strength, fruitfulness, and answered prayer.'
  },
  {
    id: 46,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'Romans 6:5',
    summary: 'Union with Christ in death includes the hope of sharing in his resurrection.',
    declaration: 'Because I am united with Christ in death, I share fully in His victorious resurrection power.'
  },
  {
    id: 47,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'Romans 6:8–14',
    summary: 'Believers are alive to God in Christ and are no longer to let sin rule their bodies.',
    declaration: 'I am alive to God in Christ Jesus; sin has no mastery over my body or thoughts.'
  },
  {
    id: 48,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'Romans 7:4–6',
    summary: 'Believers belong to Christ and serve God in the new way of the Spirit.',
    declaration: 'I belong to the resurrected Christ and serve God in the liberating new way of the Holy Spirit.'
  },
  {
    id: 49,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'Romans 8:9–11',
    summary: 'The Spirit of God dwells in believers; Christ is in them, and the Spirit gives life.',
    declaration: 'The Spirit of God lives in me; Christ is in me, giving resurrection life to my body.'
  },
  {
    id: 50,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'Romans 12:4–5',
    summary: 'Believers are one body in Christ and individually belong to one another.',
    declaration: 'I am an essential member of the body of Christ, united and belonging to God’s people.'
  },
  {
    id: 51,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: '1 Corinthians 1:30–31',
    summary: 'God unites believers with Christ, who is their wisdom, righteousness, holiness, and redemption.',
    declaration: 'God united me with Christ, who is my divine wisdom, righteousness, holiness, and redemption.'
  },
  {
    id: 52,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: '1 Corinthians 12:12–13',
    summary: 'By one Spirit believers are baptized into one body and share one Spirit.',
    declaration: 'By one Spirit I was baptized into Christ’s body; I share in His one divine Spirit.'
  },
  {
    id: 53,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: '2 Corinthians 1:21–22',
    summary: 'God establishes believers in Christ, anoints them, marks them as his own, and gives the Spirit as a guarantee.',
    declaration: 'God has established and anointed me, placed His seal of ownership on me, and given the Spirit in my heart.'
  },
  {
    id: 54,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'Ephesians 2:4–7',
    summary: 'God makes believers alive with Christ, raises them with him, and seats them with him in heavenly realms.',
    declaration: 'God made me alive with Christ and seated me with Him in heavenly realms above all evil.'
  },
  {
    id: 55,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'Colossians 2:9–12',
    summary: 'Believers are complete in Christ and share spiritually in his death, burial, and resurrection.',
    declaration: 'I am complete in Christ Jesus, lacking nothing essential for spiritual victory.'
  },
  {
    id: 56,
    secNum: 4,
    secId: 'sec4',
    secTitle: 'Union with Christ and spiritual position',
    ref: 'Colossians 3:1–4',
    summary: 'Believers have been raised with Christ; their true life is hidden with him in God.',
    declaration: 'I have been raised with Christ; my real life is safely hidden with Christ in God.'
  },

  // --- 5. GOD’S LOVE, PEACE, AND SECURITY (57-70) ---
  {
    id: 57,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: 'John 16:27',
    summary: 'The Father himself loves believers because they love Jesus and believe he came from God.',
    declaration: 'The Father Himself loves me tenderly because I love Jesus and believe He came from God.'
  },
  {
    id: 58,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: 'Romans 8:28',
    summary: 'God works all things together for good for those who love him and are called according to his purpose.',
    declaration: 'God causes every circumstance, setback, and test to work together for my ultimate good.'
  },
  {
    id: 59,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: 'Romans 8:35–39',
    summary: 'Nothing in creation can separate believers from God’s love in Christ Jesus.',
    declaration: 'Neither death, life, fears, nor any spiritual power can ever separate me from God’s love in Christ.'
  },
  {
    id: 60,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: 'Romans 15:13',
    summary: 'The God of hope fills believers with joy and peace as they trust him.',
    declaration: 'The God of hope fills me with all joy and peace as I trust Him, overflowing by the Holy Spirit.'
  },
  {
    id: 61,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: '1 Corinthians 10:13',
    summary: 'God is faithful in temptation and provides a way to endure it.',
    declaration: 'God is faithful; He never lets temptation overpower me and always provides a way to stand firm.'
  },
  {
    id: 62,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: '2 Corinthians 4:8–9',
    summary: 'Believers may be pressured but are not crushed, perplexed but not abandoned, struck down but not destroyed.',
    declaration: 'I may be pressured, but I am not crushed; perplexed, but not abandoned; struck down, but not destroyed.'
  },
  {
    id: 63,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: '2 Corinthians 12:9–10',
    summary: 'Christ’s grace is sufficient, and his power is displayed through human weakness.',
    declaration: 'Christ’s grace is all I need; when my hands shake or I feel weak, His power rests fully upon me.'
  },
  {
    id: 64,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: 'Philippians 1:6',
    summary: 'God will continue and complete the good work he began in believers.',
    declaration: 'God who started a good work in me will be faithful to complete it until the day of Jesus Christ.'
  },
  {
    id: 65,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: 'Philippians 4:6–7',
    summary: 'Prayer and thanksgiving lead to God’s peace guarding hearts and minds in Christ.',
    declaration: 'As I pray with gratitude, God’s peace which surpasses understanding guards my heart and mind.'
  },
  {
    id: 66,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: 'Philippians 4:11–13',
    summary: 'Christ gives strength to live faithfully in both abundance and need.',
    declaration: 'I can do all things through Christ who gives me strength; I have learned the secret of contentment.'
  },
  {
    id: 67,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: 'Colossians 3:15',
    summary: 'Christ’s peace is to rule in believers’ hearts as members of one body.',
    declaration: 'I let the peace of Christ rule as umpire in my heart at all times.'
  },
  {
    id: 68,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: '2 Thessalonians 3:3',
    summary: 'The Lord is faithful, strengthens believers, and guards them from the evil one.',
    declaration: 'The Lord is faithful; He strengthens me and shields me from the attacks of the evil one.'
  },
  {
    id: 69,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: '1 Peter 1:3–5',
    summary: 'New birth gives living hope and an inheritance kept in heaven, with believers guarded by God’s power.',
    declaration: 'I have living hope and an imperishable inheritance, safely shielded by God’s mighty power.'
  },
  {
    id: 70,
    secNum: 5,
    secId: 'sec5',
    secTitle: 'God’s love, peace, and security',
    ref: '1 John 4:4',
    summary: 'The Spirit in believers is greater than the spirit active in the world.',
    declaration: 'The Holy Spirit in me is greater than any lust, fear, or spirit in this world.'
  },

  // --- 6. THE HOLY SPIRIT’S PRESENCE AND WORK (71-84) ---
  {
    id: 71,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'John 14:15–17',
    summary: 'The Spirit is the Advocate who lives with believers and will be in them.',
    declaration: 'The Holy Spirit is my personal Advocate and Helper who lives permanently inside of me.'
  },
  {
    id: 72,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'John 14:25–27',
    summary: 'The Spirit teaches, reminds, and helps Christ’s people receive Christ’s peace.',
    declaration: 'The Holy Spirit teaches me all truth, reminds me of Jesus’ words, and imparts divine peace.'
  },
  {
    id: 73,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'John 16:7–15',
    summary: 'The Spirit guides believers into truth and glorifies Christ.',
    declaration: 'The Spirit of truth guides me into all reality and reveals Jesus to my heart.'
  },
  {
    id: 74,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'Acts 1:8',
    summary: 'The Holy Spirit gives power to witness for Christ.',
    declaration: 'I have received supernatural power through the Holy Spirit to represent Christ boldly.'
  },
  {
    id: 75,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'Acts 2:38–39',
    summary: 'Those who repent and believe receive the Spirit; the promise extends to all whom God calls.',
    declaration: 'The promise of the Holy Spirit belongs to me as one called and redeemed by God.'
  },
  {
    id: 76,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'Acts 4:31',
    summary: 'The Spirit fills believers and gives boldness to speak God’s word.',
    declaration: 'I am filled with the Holy Spirit and speak God’s truth with courage and clarity.'
  },
  {
    id: 77,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'Romans 5:5',
    summary: 'God’s love is poured into believers’ hearts through the Holy Spirit.',
    declaration: 'God’s unfailing love is generously poured out into my heart through the Holy Spirit.'
  },
  {
    id: 78,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'Romans 8:26–27',
    summary: 'The Spirit helps weakness and intercedes according to God’s will.',
    declaration: 'In my weakness, the Holy Spirit helps me and intercedes for me according to God’s perfect will.'
  },
  {
    id: 79,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: '1 Corinthians 2:12–16',
    summary: 'Believers receive the Spirit to understand God’s gifts and possess the mind of Christ.',
    declaration: 'I have received God’s Spirit to understand His gifts; I possess the mind of Christ.'
  },
  {
    id: 80,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: '1 Corinthians 3:16–17',
    summary: 'The church is God’s temple, and God’s Spirit lives in believers.',
    declaration: 'I am God’s living temple; the Holy Spirit dwells within me in power and holiness.'
  },
  {
    id: 81,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: '1 Corinthians 6:19–20',
    summary: 'The body is a temple of the Holy Spirit; believers belong to God and are called to honor him.',
    declaration: 'My body is a sacred temple of the Holy Spirit; I was bought with a price to honor God with my body.'
  },
  {
    id: 82,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: '1 Corinthians 12:4–11',
    summary: 'The Spirit distributes gifts for the common good.',
    declaration: 'The Spirit has deposited unique spiritual gifts in me to serve others and build God’s kingdom.'
  },
  {
    id: 83,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'Ephesians 1:13–14',
    summary: 'Believers are sealed with the promised Spirit, the guarantee of their inheritance.',
    declaration: 'I am permanently sealed with the promised Holy Spirit as the guarantee of my eternal inheritance.'
  },
  {
    id: 84,
    secNum: 6,
    secId: 'sec6',
    secTitle: 'The Holy Spirit’s presence and work',
    ref: 'Ephesians 5:18–21',
    summary: 'Believers are to be continually filled with the Spirit, expressing worship, gratitude, and mutual submission.',
    declaration: 'I am continually filled with the Spirit, walking in heartfelt thanksgiving and worship.'
  },

  // --- 7. PURPOSE, CALLING, AND GOOD WORKS (85-98) ---
  {
    id: 85,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Matthew 5:13–16',
    summary: 'Jesus’ disciples are salt and light, called to display good works that point to the Father.',
    declaration: 'I am the salt of the earth and the light of the world; my diligence points people to the Father.'
  },
  {
    id: 86,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Matthew 28:18–20',
    summary: 'Christ’s followers are commissioned to make disciples, baptize, and teach obedience.',
    declaration: 'I am commissioned by Christ’s ultimate authority; He is with me always.'
  },
  {
    id: 87,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'John 15:16',
    summary: 'Jesus chooses and appoints disciples to go, bear lasting fruit, and pray in his name.',
    declaration: 'Jesus chose and appointed me to go and bear lasting fruit in my work and relationships.'
  },
  {
    id: 88,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Acts 9:15–16',
    summary: 'Christ identifies his servant as a chosen instrument for carrying his name to others.',
    declaration: 'I am Christ’s chosen instrument to carry His name and make an impact in my generation.'
  },
  {
    id: 89,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Romans 1:5–6',
    summary: 'Believers receive grace and apostleship’s mission to bring people to faith and obedience.',
    declaration: 'I have received grace to live out my calling and inspire obedience through faith.'
  },
  {
    id: 90,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Romans 12:1–2',
    summary: 'Believers present themselves to God and are transformed to discern his will.',
    declaration: 'I present my body as a living sacrifice; my mind is transformed to know God’s good and perfect will.'
  },
  {
    id: 91,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Romans 12:6–8',
    summary: 'Each believer has grace-given gifts to exercise in service.',
    declaration: 'I use my God-given gifts, technical skills, and creativity to serve diligently with joy.'
  },
  {
    id: 92,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Romans 15:5–7',
    summary: 'Believers are to live with Christlike endurance, unity, and mutual welcome.',
    declaration: 'God gives me endurance, unity, and a heart to welcome others just as Christ welcomed me.'
  },
  {
    id: 93,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: '1 Corinthians 15:58',
    summary: 'Work for the Lord is not useless; believers are urged to be steady and devoted.',
    declaration: 'I am steadfast and immovable; my daily labor, pushups, and study in the Lord are never in vain.'
  },
  {
    id: 94,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: '2 Corinthians 5:14–15',
    summary: 'Christ’s love controls believers so they live for him rather than for themselves.',
    declaration: 'Christ’s love controls and compels me; I live no longer for selfish indulgence, but for Him.'
  },
  {
    id: 95,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Ephesians 2:10',
    summary: 'Believers are God’s workmanship, created in Christ for good works prepared by God.',
    declaration: 'I am God’s masterpiece, created in Christ Jesus for good works planned for me in advance.'
  },
  {
    id: 96,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Ephesians 4:1–3',
    summary: 'Believers are called to live worthy of their calling with humility, patience, love, and unity.',
    declaration: 'I walk in a manner worthy of my high calling, with humility, patience, and love.'
  },
  {
    id: 97,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: 'Philippians 2:12–13',
    summary: 'God works in believers to give them both the desire and power to do what pleases him.',
    declaration: 'God is actively working inside me, giving me both the desire and the power to do what pleases Him.'
  },
  {
    id: 98,
    secNum: 7,
    secId: 'sec7',
    secTitle: 'Purpose, calling, and good works',
    ref: '2 Timothy 1:9',
    summary: 'God saves and calls believers to a holy life according to grace and purpose, not works.',
    declaration: 'God saved me and called me to a holy life according to His sovereign grace and eternal purpose.'
  },

  // --- 8. SPIRITUAL AUTHORITY, VICTORY, AND PERSEVERANCE (99-112) ---
  {
    id: 99,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'Luke 10:17–20',
    summary: 'Jesus gives his representatives authority over the enemy, while emphasizing that their deepest joy is belonging to God.',
    declaration: 'I walk in authority over the enemy, rejoicing most that my name is written in heaven.'
  },
  {
    id: 100,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'John 16:33',
    summary: 'In Christ believers can have peace because he has overcome the world.',
    declaration: 'In Christ I have deep peace, for Jesus has completely overcome the world.'
  },
  {
    id: 101,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'Acts 16:5–7',
    summary: 'The early church advances in faith and is guided by the Holy Spirit’s direction.',
    declaration: 'I am strengthened in faith daily and sensitive to the guidance of the Holy Spirit.'
  },
  {
    id: 102,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'Romans 8:37',
    summary: 'Through Christ’s love, believers are more than conquerors in every trial.',
    declaration: 'In all things, trials, and cravings, I am more than a conqueror through Christ who loved me.'
  },
  {
    id: 103,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'Romans 16:20',
    summary: 'God will soon crush Satan under the feet of his people; grace remains with them.',
    declaration: 'The God of peace will crush Satan under my feet; the grace of our Lord Jesus is with me.'
  },
  {
    id: 104,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: '1 Corinthians 15:54–57',
    summary: 'Through Christ’s victory, death does not have the final word.',
    declaration: 'Thanks be to God who gives me victory through our Lord Jesus Christ over sin and death.'
  },
  {
    id: 105,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: '2 Corinthians 10:3–5',
    summary: 'Believers use God’s weapons to tear down false arguments and bring thoughts under Christ’s rule.',
    declaration: 'I use mighty spiritual weapons to tear down toxic thoughts and bring every mindset captive to Christ.'
  },
  {
    id: 106,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'Ephesians 6:10–13',
    summary: 'Believers are strengthened in the Lord and equipped to stand against spiritual evil.',
    declaration: 'I am strong in the Lord and put on the full armor of God to stand firm against every scheme.'
  },
  {
    id: 107,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'Philippians 3:20–21',
    summary: 'Believers are citizens of heaven and await Christ’s transforming return.',
    declaration: 'My true citizenship is in heaven, eagerly awaiting the Lord Jesus who transforms me.'
  },
  {
    id: 108,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: '2 Timothy 4:7–8',
    summary: 'Faithful perseverance can finish the race and look forward to the Lord’s reward.',
    declaration: 'I am fighting the good fight, finishing the race, and keeping the faith for my crown of righteousness.'
  },
  {
    id: 109,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'Hebrews 4:14–16',
    summary: 'Because Christ is the great High Priest, believers can approach God’s throne confidently for mercy and grace.',
    declaration: 'I approach the throne of grace with boldness to receive mercy and timely help in every struggle.'
  },
  {
    id: 110,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'Hebrews 12:1–3',
    summary: 'Believers can run with endurance by fixing their eyes on Jesus.',
    declaration: 'I strip off every hindering weight and run my race with endurance, fixing my eyes on Jesus.'
  },
  {
    id: 111,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: 'James 4:7–8',
    summary: 'Submission to God and resistance to the devil are required, with the promise that the devil will flee.',
    declaration: 'I submit myself completely to God and resist the devil; the enemy must flee from me.'
  },
  {
    id: 112,
    secNum: 8,
    secId: 'sec8',
    secTitle: 'Spiritual authority, victory, and perseverance',
    ref: '1 John 5:18',
    summary: 'The one born of God is kept safe, and the evil one cannot ultimately take possession.',
    declaration: 'Born of God, Jesus keeps me safe, and the evil one cannot lay claim on my soul.'
  },

  // --- 9. COMMUNITY, SERVICE, AND RELATIONSHIPS (113-126) ---
  {
    id: 113,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'John 13:34–35',
    summary: 'Christ’s disciples are identified by love for one another.',
    declaration: 'I am known as Jesus’ authentic disciple by the sincere love I demonstrate to others.'
  },
  {
    id: 114,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Acts 2:42–47',
    summary: 'The church is a devoted community of teaching, fellowship, shared meals, prayer, generosity, and worship.',
    declaration: 'I am devoted to biblical fellowship, prayer, mutual generosity, and genuine community.'
  },
  {
    id: 115,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Romans 12:9–16',
    summary: 'Believers are called to sincere love, practical service, empathy, hospitality, and humility.',
    declaration: 'I practice genuine love, hate what is evil, serve with zeal, and show hospitality and humility.'
  },
  {
    id: 116,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Romans 12:18–21',
    summary: 'Believers pursue peace and overcome evil with good.',
    declaration: 'As far as it depends on me, I live at peace with everyone and overcome evil by doing good.'
  },
  {
    id: 117,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Romans 14:7–9',
    summary: 'Believers belong to the Lord in life and death because Christ died and rose again.',
    declaration: 'Whether I live or die, I belong entirely to the Lord Jesus who died and rose for me.'
  },
  {
    id: 118,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: '1 Corinthians 12:18–27',
    summary: 'Every member has a place in Christ’s body, and each part is needed.',
    declaration: 'God arranged me with precision in the body of Christ; my gifts and life are truly needed.'
  },
  {
    id: 119,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Galatians 5:13–14',
    summary: 'Christian freedom is expressed through loving service, fulfilling the law of love.',
    declaration: 'I use my spiritual freedom not to indulge the flesh, but to serve others humbly in love.'
  },
  {
    id: 120,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Galatians 6:1–2',
    summary: 'Spirit-led believers restore the fallen gently and carry one another’s burdens.',
    declaration: 'Guided by the Spirit, I restore others with gentleness and carry burdens with empathy.'
  },
  {
    id: 121,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Ephesians 4:11–16',
    summary: 'Christ equips the church through ministry gifts so the body grows into maturity and love.',
    declaration: 'I grow into mature Christlikeness, speaking the truth in love as part of Christ’s body.'
  },
  {
    id: 122,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Ephesians 4:25–32',
    summary: 'Members of Christ’s body practice truth, constructive speech, kindness, forgiveness, and compassion.',
    declaration: 'I put away bitterness and speak words that build up, forgiving others as God in Christ forgave me.'
  },
  {
    id: 123,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Philippians 2:1–5',
    summary: 'Union with Christ produces humility, concern for others, and the mind of Christ.',
    declaration: 'I embrace the mindset of Christ, valuing others humbly and looking out for their interests.'
  },
  {
    id: 124,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: 'Colossians 3:12–17',
    summary: 'God’s chosen people clothe themselves with compassion, patience, forgiveness, love, peace, and gratitude.',
    declaration: 'As God’s chosen son, I clothe myself in compassion, kindness, humility, patience, and love.'
  },
  {
    id: 125,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: '1 Peter 4:8–11',
    summary: 'Believers use spiritual gifts to serve one another as faithful stewards of God’s grace.',
    declaration: 'I am a faithful steward of God’s grace, using my energy and abilities to serve others.'
  },
  {
    id: 126,
    secNum: 9,
    secId: 'sec9',
    secTitle: 'Community, service, and relationships',
    ref: '1 John 3:16–18',
    summary: 'Christ’s love becomes visible when believers give practical help to those in need.',
    declaration: 'I show the love of Christ not with mere words, but with practical action and truth.'
  },

  // --- 10. HOLINESS, HOPE, INHERITANCE, AND FUTURE GLORY (127-140) ---
  {
    id: 127,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: 'Romans 6:17–18',
    summary: 'Believers, freed from sin’s control, become servants of righteous living.',
    declaration: 'Freed from sin’s tyranny, I am now a willing servant of holy and righteous living.'
  },
  {
    id: 128,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: 'Romans 8:18–25',
    summary: 'Present suffering does not compare with coming glory; believers wait with confident hope.',
    declaration: 'My present challenges are nothing compared to the glorious future God has prepared for me.'
  },
  {
    id: 129,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: 'Romans 8:29–30',
    summary: 'God’s purpose is to conform believers to Christ’s image and bring his saving work to completion.',
    declaration: 'God is actively conforming me to the image of His Son, bringing His saving purpose to completion.'
  },
  {
    id: 130,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: '1 Corinthians 1:2',
    summary: 'Those belonging to Christ are made holy and called to be holy.',
    declaration: 'I am sanctified in Christ Jesus and called to live a dedicated, holy life.'
  },
  {
    id: 131,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: '1 Corinthians 6:11',
    summary: 'The believer’s past identity does not define the new standing given through Christ and the Spirit.',
    declaration: 'My past failures do not define me; I am washed, sanctified, and justified in Christ.'
  },
  {
    id: 132,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: '2 Corinthians 3:18',
    summary: 'The Spirit transforms believers progressively into Christ’s image.',
    declaration: 'With unveiled face, the Spirit is transforming me from one degree of glory to another into Christ’s image.'
  },
  {
    id: 133,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: '2 Corinthians 7:1',
    summary: 'Because of God’s promises, believers pursue holiness in reverence for God.',
    declaration: 'Holding these precious promises, I cleanse my mind and pursue complete holiness in the fear of God.'
  },
  {
    id: 134,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: 'Ephesians 1:3',
    summary: 'God has blessed believers in Christ with every spiritual blessing in the heavenly realms.',
    declaration: 'God has blessed me in Christ with every single spiritual blessing in heavenly places.'
  },
  {
    id: 135,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: 'Ephesians 1:17–19',
    summary: 'Believers can know God, understand their hope and inheritance, and experience his power.',
    declaration: 'The eyes of my heart are enlightened to know the hope of my calling and God’s incomparable power.'
  },
  {
    id: 136,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: 'Ephesians 5:8–10',
    summary: 'Believers are light in the Lord and are to live as people of light, producing goodness and truth.',
    declaration: 'I am light in the Lord; I live as a child of light producing goodness, righteousness, and truth.'
  },
  {
    id: 137,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: 'Philippians 3:8–11',
    summary: 'Knowing Christ surpasses all other status; believers pursue Christ and resurrection life.',
    declaration: 'Knowing Christ surpasses all earthly status; I press forward to know Him and His resurrection power.'
  },
  {
    id: 138,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: 'Colossians 1:21–23',
    summary: 'Those once alienated are reconciled to God and are called to continue in faith.',
    declaration: 'Once alienated, I am reconciled to present holy and blameless as I continue grounded in faith.'
  },
  {
    id: 139,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: '1 Thessalonians 5:23–24',
    summary: 'God himself sanctifies believers completely, and the faithful God will accomplish it.',
    declaration: 'The God of peace sanctifies me completely—spirit, soul, and body; the One who calls me is faithful.'
  },
  {
    id: 140,
    secNum: 10,
    secId: 'sec10',
    secTitle: 'Holiness, hope, inheritance, and future glory',
    ref: '1 Peter 1:13–16',
    summary: 'Believers set their hope on grace, live as obedient children, and pursue holiness because God is holy.',
    declaration: 'I set my hope fully on God’s grace, live as an obedient son, and walk in holiness as He is holy.'
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { IDENTITY_VERSES, IDENTITY_SECTIONS, COMPACT_CONFESSION };
}
