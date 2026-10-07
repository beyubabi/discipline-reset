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

const RAW_VERSES = [
  // --- 1. NEW LIFE AND NEW CREATION (1-14) ---
  [1, "John 1:12–13", "Those who receive Christ and believe in him become God’s children, born of God.", "I have received Christ and believed in His name; I am born of God and am His beloved child."],
  [2, "John 3:3–8", "Through the Spirit, a person is born again and receives new spiritual life.", "Through the Holy Spirit, I have been born again and given brand new spiritual life."],
  [3, "John 5:24", "Whoever hears Christ and believes the Father has eternal life and has passed from death into life.", "I have heard Christ and believed the Father; I have eternal life and have passed out of death into life."],
  [4, "John 6:35–40", "Those who come to Jesus are received, satisfied, and raised to eternal life.", "I have come to Jesus; I am welcomed, spiritually satisfied, and kept for eternal life."],
  [5, "John 7:37–39", "Those who believe in Jesus receive the Holy Spirit, pictured as living water.", "I believe in Jesus; the Holy Spirit flows within me like rivers of living water."],
  [6, "John 10:27–29", "Christ’s people hear his voice, belong to him, receive eternal life, and are kept secure.", "I hear the Shepherd’s voice, belong securely to Christ, and no one can snatch me from His hand."],
  [7, "John 11:25–26", "Whoever believes in Christ lives, even though physical death occurs, and will never ultimately perish.", "Because I believe in Christ who is the Resurrection and the Life, I will never perish."],
  [8, "John 14:16–20", "Believers are not abandoned; the Spirit dwells with them and Christ lives in them.", "I am not an orphan and never abandoned; the Spirit lives with me and Christ dwells in me."],
  [9, "John 15:1–5", "Believers are branches connected to Christ, the true vine, and bear fruit by remaining in him.", "I am a living branch connected to Christ the true vine; as I remain in Him, I bear lasting fruit."],
  [10, "John 15:9–17", "Christ’s disciples are loved, called friends, chosen, and appointed to bear lasting fruit.", "I am deeply loved, chosen by Jesus, called His friend, and appointed to bear enduring fruit."],
  [11, "Romans 6:3–11", "Those united with Christ share in his death and resurrection and are to live a new life.", "I am united with Christ in His death and resurrection; sin has lost its dominion and I walk in new life."],
  [12, "Romans 8:1–4", "There is no condemnation for those who belong to Christ Jesus; the Spirit brings freedom.", "There is now no condemnation for me in Christ Jesus; the law of the Spirit has set me free."],
  [13, "2 Corinthians 5:17", "Anyone who belongs to Christ has become a new person; the old life is gone.", "I belong to Christ and am a brand-new creation; the old life is gone and new life is here."],
  [14, "Galatians 2:20", "The old self has been crucified with Christ, and Christ’s life is now expressed through faith.", "My old self is crucified with Christ; it is no longer I who live, but Christ who lives in me."],

  // --- 2. ACCEPTANCE, FORGIVENESS, AND JUSTIFICATION (15-28) ---
  [15, "Romans 3:21–26", "God declares sinners righteous through faith in Jesus, apart from human achievement.", "God has declared me righteous through faith in Jesus, completely apart from my performance."],
  [16, "Romans 4:5–8", "God counts faith as righteousness and does not count forgiven sin against the believer.", "God counts my faith as righteousness and never counts forgiven sin against me."],
  [17, "Romans 5:1–5", "Being made right by faith brings peace with God, access to grace, hope, and God’s love through the Spirit.", "Being justified by faith, I have peace with God, direct access to grace, and confident hope."],
  [18, "Romans 5:6–11", "Believers are reconciled to God through Christ’s death and are saved through his life.", "I am reconciled to God through the death of Jesus and am actively saved through His resurrection life."],
  [19, "Romans 5:18–19", "Christ’s obedience makes justification and righteous standing available to those who receive him.", "Through Christ’s perfect obedience, I stand justified and declared righteous before God."],
  [20, "Romans 8:31–34", "God is for believers; no charge can successfully stand against those God has justified.", "God is on my side; no accusation can stand against me because God Himself has justified me."],
  [21, "1 Corinthians 6:9–11", "Believers have been washed, made holy, and made right in the name of Jesus and by the Spirit.", "I have been washed clean, sanctified, and justified in the name of the Lord Jesus Christ."],
  [22, "2 Corinthians 5:18–21", "God reconciles believers to himself through Christ and gives them a ministry of reconciliation.", "God has reconciled me to Himself and made me the righteousness of God in Christ Jesus."],
  [23, "Galatians 3:13–14", "Christ redeems from the curse and brings Abraham’s blessing and the promised Spirit through faith.", "Christ redeemed me from the curse; Abraham’s blessing and the Holy Spirit are mine through faith."],
  [24, "Ephesians 1:7–8", "In Christ believers have redemption through his blood and the forgiveness of sins.", "In Christ I have redemption through His blood and total forgiveness according to His rich grace."],
  [25, "Colossians 1:13–14", "God rescues believers from darkness, transfers them into Christ’s kingdom, and gives redemption.", "God rescued me from the dominion of darkness and transferred me into the kingdom of His Son."],
  [26, "Colossians 2:13–14", "God makes believers alive with Christ, forgives all sins, and cancels the record of debt.", "God made me alive with Christ, forgave all my sins, and canceled the entire debt that stood against me."],
  [27, "Hebrews 10:10–14", "Christ’s offering sanctifies believers and provides a complete basis for approaching God.", "By Christ’s once-for-all sacrifice, I have been made holy and perfected forever in God’s sight."],
  [28, "1 John 1:7–9", "Walking in the light brings fellowship, cleansing through Jesus’ blood, and forgiveness after confession.", "As I walk in the light and confess my sins, the blood of Jesus cleanses me from all unrighteousness."],

  // --- 3. ADOPTION, BELONGING, AND GOD’S FAMILY (29-42) ---
  [29, "Matthew 12:48–50", "Whoever does the Father’s will belongs to Jesus’ spiritual family.", "As I do the will of God, Jesus claims me as His brother and true family."],
  [30, "Mark 3:33–35", "Jesus identifies his true family as those who do God’s will.", "I belong to Jesus’ eternal household; I am part of God’s authentic family."],
  [31, "John 1:12–13", "Faith in Christ gives the status of children of God.", "Through faith in Christ, I hold the permanent status and dignity of God’s child."],
  [32, "Romans 8:14–17", "The Spirit leads believers as God’s children; they are adopted and may call God Father.", "The Spirit leads me as an adopted son; I boldly call God Abba, Father, and am an heir with Christ."],
  [33, "Romans 9:25–26", "Those once outside God’s people are called God’s children through his saving mercy.", "Though once an outsider, God’s mercy calls me His beloved child."],
  [34, "2 Corinthians 6:16–18", "God lives among his people, receives them, and promises to be their Father.", "God lives in me, welcomes me, and is a Father to me as His beloved son."],
  [35, "Galatians 3:26–29", "Faith in Christ makes believers God’s children, united in Christ, and heirs of promise.", "In Christ Jesus I am a child of God through faith and an heir according to the promise."],
  [36, "Galatians 4:4–7", "Redemption brings adoption; the Spirit confirms sonship, and the believer becomes an heir.", "I am no longer a slave to fear, but an adopted son and an heir through God."],
  [37, "Ephesians 2:13–19", "Those far away are brought near by Christ and become fellow citizens and members of God’s household.", "I have been brought near by Christ’s blood; I am a citizen of heaven and member of God’s household."],
  [38, "Ephesians 3:14–15", "The whole family in heaven and earth derives its identity from the Father.", "My ultimate identity and name come from the Father who created heaven and earth."],
  [39, "Philippians 2:14–16", "Believers shine as God’s children in a dark world while holding out the word of life.", "I shine like a star in a dark world, living without complaining and holding out the word of life."],
  [40, "1 Peter 2:9–10", "Believers are a chosen people, royal priests, holy nation, and God’s special possession.", "I am chosen, a royal priest, holy, and God’s special possession to declare His marvelous praises."],
  [41, "1 John 3:1–2", "God’s love makes believers his children now, with a future likeness to Christ.", "See how lavishly the Father loves me: I am called a child of God right now, and will be like Jesus."],
  [42, "1 John 5:1–5", "Those who believe Jesus is the Christ are born of God and overcome the world through faith.", "Born of God, I overcome the pressures and temptations of the world through my faith."],

  // --- 4. UNION WITH CHRIST AND SPIRITUAL POSITION (43-56) ---
  [43, "John 6:56–57", "Whoever feeds on Christ remains in him, and Christ remains in that person.", "I live in deep spiritual union with Christ; I remain in Him and He remains in me."],
  [44, "John 14:23", "The Father and Son make their home with those who love Christ and obey his teaching.", "The Father and Jesus have made their personal home inside my life."],
  [45, "John 15:4–7", "Remaining in Christ is the source of spiritual fruit, prayer, and effective discipleship.", "Remaining in Christ is the fountain of all my spiritual strength, fruitfulness, and answered prayer."],
  [46, "Romans 6:5", "Union with Christ in death includes the hope of sharing in his resurrection.", "Because I am united with Christ in death, I share fully in His victorious resurrection power."],
  [47, "Romans 6:8–14", "Believers are alive to God in Christ and are no longer to let sin rule their bodies.", "I am alive to God in Christ Jesus; sin has no mastery over my body or thoughts."],
  [48, "Romans 7:4–6", "Believers belong to Christ and serve God in the new way of the Spirit.", "I belong to the resurrected Christ and serve God in the liberating new way of the Holy Spirit."],
  [49, "Romans 8:9–11", "The Spirit of God dwells in believers; Christ is in them, and the Spirit gives life.", "The Spirit of God lives in me; Christ is in me, giving resurrection life to my body."],
  [50, "Romans 12:4–5", "Believers are one body in Christ and individually belong to one another.", "I am an essential member of the body of Christ, united and belonging to God’s people."],
  [51, "1 Corinthians 1:30–31", "God unites believers with Christ, who is their wisdom, righteousness, holiness, and redemption.", "God united me with Christ, who is my divine wisdom, righteousness, holiness, and redemption."],
  [52, "1 Corinthians 12:12–13", "By one Spirit believers are baptized into one body and share one Spirit.", "By one Spirit I was baptized into Christ’s body; I share in His one divine Spirit."],
  [53, "2 Corinthians 1:21–22", "God establishes believers in Christ, anoints them, marks them as his own, and gives the Spirit as a guarantee.", "God has established and anointed me, placed His seal of ownership on me, and given the Spirit in my heart."],
  [54, "Ephesians 2:4–7", "God makes believers alive with Christ, raises them with him, and seats them with him in heavenly realms.", "God made me alive with Christ and seated me with Him in heavenly realms above all evil."],
  [55, "Colossians 2:9–12", "Believers are complete in Christ and share spiritually in his death, burial, and resurrection.", "I am complete in Christ Jesus, lacking nothing essential for spiritual victory."],
  [56, "Colossians 3:1–4", "Believers have been raised with Christ; their true life is hidden with him in God.", "I have been raised with Christ; my real life is safely hidden with Christ in God."],

  // --- 5. GOD’S LOVE, PEACE, AND SECURITY (57-70) ---
  [57, "John 16:27", "The Father himself loves believers because they love Jesus and believe he came from God.", "The Father Himself loves me tenderly because I love Jesus and believe He came from God."],
  [58, "Romans 8:28", "God works all things together for good for those who love him and are called according to his purpose.", "God causes every circumstance, setback, and test to work together for my ultimate good."],
  [59, "Romans 8:35–39", "Nothing in creation can separate believers from God’s love in Christ Jesus.", "Neither death, life, fears, nor any spiritual power can ever separate me from God’s love in Christ."],
  [60, "Romans 15:13", "The God of hope fills believers with joy and peace as they trust him.", "The God of hope fills me with all joy and peace as I trust Him, overflowing by the Holy Spirit."],
  [61, "1 Corinthians 10:13", "God is faithful in temptation and provides a way to endure it.", "God is faithful; He never lets temptation overpower me and always provides a way to stand firm."],
  [62, "2 Corinthians 4:8–9", "Believers may be pressured but are not crushed, perplexed but not abandoned, struck down but not destroyed.", "I may be pressured, but I am not crushed; perplexed, but not abandoned; struck down, but not destroyed."],
  [63, "2 Corinthians 12:9–10", "Christ’s grace is sufficient, and his power is displayed through human weakness.", "Christ’s grace is all I need; when my hands shake or I feel weak, His power rests fully upon me."],
  [64, "Philippians 1:6", "God will continue and complete the good work he began in believers.", "God who started a good work in me will be faithful to complete it until the day of Jesus Christ."],
  [65, "Philippians 4:6–7", "Prayer and thanksgiving lead to God’s peace guarding hearts and minds in Christ.", "As I pray with gratitude, God’s peace which surpasses understanding guards my heart and mind."],
  [66, "Philippians 4:11–13", "Christ gives strength to live faithfully in both abundance and need.", "I can do all things through Christ who gives me strength; I have learned the secret of contentment."],
  [67, "Colossians 3:15", "Christ’s peace is to rule in believers’ hearts as members of one body.", "I let the peace of Christ rule as umpire in my heart at all times."],
  [68, "2 Thessalonians 3:3", "The Lord is faithful, strengthens believers, and guards them from the evil one.", "The Lord is faithful; He strengthens me and shields me from the attacks of the evil one."],
  [69, "1 Peter 1:3–5", "New birth gives living hope and an inheritance kept in heaven, with believers guarded by God’s power.", "I have living hope and an imperishable inheritance, safely shielded by God’s mighty power."],
  [70, "1 John 4:4", "The Spirit in believers is greater than the spirit active in the world.", "The Holy Spirit in me is greater than any lust, fear, or spirit in this world."],

  // --- 6. THE HOLY SPIRIT’S PRESENCE AND WORK (71-84) ---
  [71, "John 14:15–17", "The Spirit is the Advocate who lives with believers and will be in them.", "The Holy Spirit is my personal Advocate and Helper who lives permanently inside of me."],
  [72, "John 14:25–27", "The Spirit teaches, reminds, and helps Christ’s people receive Christ’s peace.", "The Holy Spirit teaches me all truth, reminds me of Jesus’ words, and imparts divine peace."],
  [73, "John 16:7–15", "The Spirit guides believers into truth and glorifies Christ.", "The Spirit of truth guides me into all reality and reveals Jesus to my heart."],
  [74, "Acts 1:8", "The Holy Spirit gives power to witness for Christ.", "I have received supernatural power through the Holy Spirit to represent Christ boldly."],
  [75, "Acts 2:38–39", "Those who repent and believe receive the Spirit; the promise extends to all whom God calls.", "The promise of the Holy Spirit belongs to me as one called and redeemed by God."],
  [76, "Acts 4:31", "The Spirit fills believers and gives boldness to speak God’s word.", "I am filled with the Holy Spirit and speak God’s truth with courage and clarity."],
  [77, "Romans 5:5", "God’s love is poured into believers’ hearts through the Holy Spirit.", "God’s unfailing love is generously poured out into my heart through the Holy Spirit."],
  [78, "Romans 8:26–27", "The Spirit helps weakness and intercedes according to God’s will.", "In my weakness, the Holy Spirit helps me and intercedes for me according to God’s perfect will."],
  [79, "1 Corinthians 2:12–16", "Believers receive the Spirit to understand God’s gifts and possess the mind of Christ.", "I have received God’s Spirit to understand His gifts; I possess the mind of Christ."],
  [80, "1 Corinthians 3:16–17", "The church is God’s temple, and God’s Spirit lives in believers.", "I am God’s living temple; the Holy Spirit dwells within me in power and holiness."],
  [81, "1 Corinthians 6:19–20", "The body is a temple of the Holy Spirit; believers belong to God and are called to honor him.", "My body is a sacred temple of the Holy Spirit; I was bought with a price to honor God with my body."],
  [82, "1 Corinthians 12:4–11", "The Spirit distributes gifts for the common good.", "The Spirit has deposited unique spiritual gifts in me to serve others and build God’s kingdom."],
  [83, "Ephesians 1:13–14", "Believers are sealed with the promised Spirit, the guarantee of their inheritance.", "I am permanently sealed with the promised Holy Spirit as the guarantee of my eternal inheritance."],
  [84, "Ephesians 5:18–21", "Believers are to be continually filled with the Spirit, expressing worship, gratitude, and mutual submission.", "I am continually filled with the Spirit, walking in heartfelt thanksgiving and worship."],

  // --- 7. PURPOSE, CALLING, AND GOOD WORKS (85-98) ---
  [85, "Matthew 5:13–16", "Jesus’ disciples are salt and light, called to display good works that point to the Father.", "I am the salt of the earth and the light of the world; my diligence points people to the Father."],
  [86, "Matthew 28:18–20", "Christ’s followers are commissioned to make disciples, baptize, and teach obedience.", "I am commissioned by Christ’s ultimate authority; He is with me always."],
  [87, "John 15:16", "Jesus chooses and appoints disciples to go, bear lasting fruit, and pray in his name.", "Jesus chose and appointed me to go and bear lasting fruit in my work and relationships."],
  [88, "Acts 9:15–16", "Christ identifies his servant as a chosen instrument for carrying his name to others.", "I am Christ’s chosen instrument to carry His name and make an impact in my generation."],
  [89, "Romans 1:5–6", "Believers receive grace and apostleship’s mission to bring people to faith and obedience.", "I have received grace to live out my calling and inspire obedience through faith."],
  [90, "Romans 12:1–2", "Believers present themselves to God and are transformed to discern his will.", "I present my body as a living sacrifice; my mind is transformed to know God’s good and perfect will."],
  [91, "Romans 12:6–8", "Each believer has grace-given gifts to exercise in service.", "I use my God-given gifts, technical skills, and creativity to serve diligently with joy."],
  [92, "Romans 15:5–7", "Believers are to live with Christlike endurance, unity, and mutual welcome.", "God gives me endurance, unity, and a heart to welcome others just as Christ welcomed me."],
  [93, "1 Corinthians 15:58", "Work for the Lord is not useless; believers are urged to be steady and devoted.", "I am steadfast and immovable; my daily labor, pushups, and study in the Lord are never in vain."],
  [94, "2 Corinthians 5:14–15", "Christ’s love controls believers so they live for him rather than for themselves.", "Christ’s love controls and compels me; I live no longer for selfish indulgence, but for Him."],
  [95, "Ephesians 2:10", "Believers are God’s workmanship, created in Christ for good works prepared by God.", "I am God’s masterpiece, created in Christ Jesus for good works planned for me in advance."],
  [96, "Ephesians 4:1–3", "Believers are called to live worthy of their calling with humility, patience, love, and unity.", "I walk in a manner worthy of my high calling, with humility, patience, and love."],
  [97, "Philippians 2:12–13", "God works in believers to give them both the desire and power to do what pleases him.", "God is actively working inside me, giving me both the desire and the power to do what pleases Him."],
  [98, "2 Timothy 1:9", "God saves and calls believers to a holy life according to grace and purpose, not works.", "God saved me and called me to a holy life according to His sovereign grace and eternal purpose."],

  // --- 8. SPIRITUAL AUTHORITY, VICTORY, AND PERSEVERANCE (99-112) ---
  [99, "Luke 10:17–20", "Jesus gives his representatives authority over the enemy, while emphasizing that their deepest joy is belonging to God.", "I walk in authority over the enemy, rejoicing most that my name is written in heaven."],
  [100, "John 16:33", "In Christ believers can have peace because he has overcome the world.", "In Christ I have deep peace, for Jesus has completely overcome the world."],
  [101, "Acts 16:5–7", "The early church advances in faith and is guided by the Holy Spirit’s direction.", "I am strengthened in faith daily and sensitive to the guidance of the Holy Spirit."],
  [102, "Romans 8:37", "Through Christ’s love, believers are more than conquerors in every trial.", "In all things, trials, and cravings, I am more than a conqueror through Christ who loved me."],
  [103, "Romans 16:20", "God will soon crush Satan under the feet of his people; grace remains with them.", "The God of peace will crush Satan under my feet; the grace of our Lord Jesus is with me."],
  [104, "1 Corinthians 15:54–57", "Through Christ’s victory, death does not have the final word.", "Thanks be to God who gives me victory through our Lord Jesus Christ over sin and death."],
  [105, "2 Corinthians 10:3–5", "Believers use God’s weapons to tear down false arguments and bring thoughts under Christ’s rule.", "I use mighty spiritual weapons to tear down toxic thoughts and bring every mindset captive to Christ."],
  [106, "Ephesians 6:10–13", "Believers are strengthened in the Lord and equipped to stand against spiritual evil.", "I am strong in the Lord and put on the full armor of God to stand firm against every scheme."],
  [107, "Philippians 3:20–21", "Believers are citizens of heaven and await Christ’s transforming return.", "My true citizenship is in heaven, eagerly awaiting the Lord Jesus who transforms me."],
  [108, "2 Timothy 4:7–8", "Faithful perseverance can finish the race and look forward to the Lord’s reward.", "I am fighting the good fight, finishing the race, and keeping the faith for my crown of righteousness."],
  [109, "Hebrews 4:14–16", "Because Christ is the great High Priest, believers can approach God’s throne confidently for mercy and grace.", "I approach the throne of grace with boldness to receive mercy and timely help in every struggle."],
  [110, "Hebrews 12:1–3", "Believers can run with endurance by fixing their eyes on Jesus.", "I strip off every hindering weight and run my race with endurance, fixing my eyes on Jesus."],
  [111, "James 4:7–8", "Submission to God and resistance to the devil are required, with the promise that the devil will flee.", "I submit myself completely to God and resist the devil; the enemy must flee from me."],
  [112, "1 John 5:18", "The one born of God is kept safe, and the evil one cannot ultimately take possession.", "Born of God, Jesus keeps me safe, and the evil one cannot lay claim on my soul."],

  // --- 9. COMMUNITY, SERVICE, AND RELATIONSHIPS (113-126) ---
  [113, "John 13:34–35", "Christ’s disciples are identified by love for one another.", "I am known as Jesus’ authentic disciple by the sincere love I demonstrate to others."],
  [114, "Acts 2:42–47", "The church is a devoted community of teaching, fellowship, shared meals, prayer, generosity, and worship.", "I am devoted to biblical fellowship, prayer, mutual generosity, and genuine community."],
  [115, "Romans 12:9–16", "Believers are called to sincere love, practical service, empathy, hospitality, and humility.", "I practice genuine love, hate what is evil, serve with zeal, and show hospitality and humility."],
  [116, "Romans 12:18–21", "Believers pursue peace and overcome evil with good.", "As far as it depends on me, I live at peace with everyone and overcome evil by doing good."],
  [117, "Romans 14:7–9", "Believers belong to the Lord in life and death because Christ died and rose again.", "Whether I live or die, I belong entirely to the Lord Jesus who died and rose for me."],
  [118, "1 Corinthians 12:18–27", "Every member has a place in Christ’s body, and each part is needed.", "God arranged me with precision in the body of Christ; my gifts and life are truly needed."],
  [119, "Galatians 5:13–14", "Christian freedom is expressed through loving service, fulfilling the law of love.", "I use my spiritual freedom not to indulge the flesh, but to serve others humbly in love."],
  [120, "Galatians 6:1–2", "Spirit-led believers restore the fallen gently and carry one another’s burdens.", "Guided by the Spirit, I restore others with gentleness and carry burdens with empathy."],
  [121, "Ephesians 4:11–16", "Christ equips the church through ministry gifts so the body grows into maturity and love.", "I grow into mature Christlikeness, speaking the truth in love as part of Christ’s body."],
  [122, "Ephesians 4:25–32", "Members of Christ’s body practice truth, constructive speech, kindness, forgiveness, and compassion.", "I put away bitterness and speak words that build up, forgiving others as God in Christ forgave me."],
  [123, "Philippians 2:1–5", "Union with Christ produces humility, concern for others, and the mind of Christ.", "I embrace the mindset of Christ, valuing others humbly and looking out for their interests."],
  [124, "Colossians 3:12–17", "God’s chosen people clothe themselves with compassion, patience, forgiveness, love, peace, and gratitude.", "As God’s chosen son, I clothe myself in compassion, kindness, humility, patience, and love."],
  [125, "1 Peter 4:8–11", "Believers use spiritual gifts to serve one another as faithful stewards of God’s grace.", "I am a faithful steward of God’s grace, using my energy and abilities to serve others."],
  [126, "1 John 3:16–18", "Christ’s love becomes visible when believers give practical help to those in need.", "I show the love of Christ not with mere words, but with practical action and truth."],

  // --- 10. HOLINESS, HOPE, INHERITANCE, AND FUTURE GLORY (127-140) ---
  [127, "Romans 6:17–18", "Believers, freed from sin’s control, become servants of righteous living.", "Freed from sin’s tyranny, I am now a willing servant of holy and righteous living."],
  [128, "Romans 8:18–25", "Present suffering does not compare with coming glory; believers wait with confident hope.", "My present challenges are nothing compared to the glorious future God has prepared for me."],
  [129, "Romans 8:29–30", "God’s purpose is to conform believers to Christ’s image and bring his saving work to completion.", "God is actively conforming me to the image of His Son, bringing His saving purpose to completion."],
  [130, "1 Corinthians 1:2", "Those belonging to Christ are made holy and called to be holy.", "I am sanctified in Christ Jesus and called to live a dedicated, holy life."],
  [131, "1 Corinthians 6:11", "The believer’s past identity does not define the new standing given through Christ and the Spirit.", "My past failures do not define me; I am washed, sanctified, and justified in Christ."],
  [132, "2 Corinthians 3:18", "The Spirit transforms believers progressively into Christ’s image.", "With unveiled face, the Spirit is transforming me from one degree of glory to another into Christ’s image."],
  [133, "2 Corinthians 7:1", "Because of God’s promises, believers pursue holiness in reverence for God.", "Holding these precious promises, I cleanse my mind and pursue complete holiness in the fear of God."],
  [134, "Ephesians 1:3", "God has blessed believers in Christ with every spiritual blessing in the heavenly realms.", "God has blessed me in Christ with every single spiritual blessing in heavenly places."],
  [135, "Ephesians 1:17–19", "Believers can know God, understand their hope and inheritance, and experience his power.", "The eyes of my heart are enlightened to know the hope of my calling and God’s incomparable power."],
  [136, "Ephesians 5:8–10", "Believers are light in the Lord and are to live as people of light, producing goodness and truth.", "I am light in the Lord; I live as a child of light producing goodness, righteousness, and truth."],
  [137, "Philippians 3:8–11", "Knowing Christ surpasses all other status; believers pursue Christ and resurrection life.", "Knowing Christ surpasses all earthly status; I press forward to know Him and His resurrection power."],
  [138, "Colossians 1:21–23", "Those once alienated are reconciled to God and are called to continue in faith.", "Once alienated, I am reconciled to present holy and blameless as I continue grounded in faith."],
  [139, "1 Thessalonians 5:23–24", "God himself sanctifies believers completely, and the faithful God will accomplish it.", "The God of peace sanctifies me completely—spirit, soul, and body; the One who calls me is faithful."],
  [140, "1 Peter 1:13–16", "Believers set their hope on grace, live as obedient children, and pursue holiness because God is holy.", "I set my hope fully on God’s grace, live as an obedient son, and walk in holiness as He is holy."]
];

const IDENTITY_VERSES = RAW_VERSES.map(([id, ref, summary, declaration]) => {
  const secNum = Math.ceil(id / 14);
  const sec = IDENTITY_SECTIONS[secNum - 1];
  return {
    id,
    secNum,
    secId: sec ? sec.id : `sec${secNum}`,
    secTitle: sec ? sec.title : '',
    ref,
    summary,
    declaration
  };
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { IDENTITY_VERSES, IDENTITY_SECTIONS, COMPACT_CONFESSION };
}
