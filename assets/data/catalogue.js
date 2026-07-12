/* Catalogue initial et moteur historique */
const DB=[
{r:"D837/E1",d:"DX330 DEGRAISSANT",c:1,ppg:16.13,pp:13.5,cb:null},
{r:"D837/E5",d:"DX330 DEGRAISSANT",c:5,ppg:62.78,pp:40.5,cb:null},
{r:"D8401/E5",d:"NETTOYANT BAS COV",c:5,ppg:61.19,pp:57.5,cb:null},
{r:"D8403/E3",d:"NETTOYANT POUR APPRET UVA",c:3,ppg:45.63,pp:45.55,cb:null},
{r:"D845/E5",d:"DX310 DEGRAISSANT HTE EFFICACITE",c:5,ppg:62.78,pp:45.5,cb:55},
{r:"D899/E1",d:"ANTI-SILICONE",c:1,ppg:101.17,pp:63.28,cb:null},
{r:"T497/E5",d:"NETTOYANT PISTOLET ENVIROBASE",c:5,ppg:42.02,pp:75.5,cb:null},
{r:"T499/E2K",d:"AGENT COAGULANT ENVIROBASE",c:2,ppg:93.6,pp:80.35,cb:null},
{r:"A656/E1.5K",d:"GALVAPLAST 77+DURC BOITE",c:1.5,ppg:9.22,pp:13.5,cb:null},
{r:"A656/EC1.5K",d:"GALVAPLAST 77+DURC CARTOUCHE",c:1.5,ppg:31.09,pp:17.06,cb:null},
{r:"A661/E1.5K",d:"POLYES.STANDARD+DUR",c:1.5,ppg:26.49,pp:12.8,cb:null},
{r:"D8018/E3",d:"GREYMATIC UHS PRIMA BLANC G1",c:3,ppg:145.0,pp:117.81,cb:93.9},
{r:"D8019/E3",d:"GREYMATIC UHS PRIMA FONCE G7",c:3,ppg:145.0,pp:117.81,cb:93.9},
{r:"D8024/E3",d:"GREYMATIC UHS PRIMA GRIS G5",c:3,ppg:145.0,pp:117.81,cb:93.9},
{r:"D8080/E0.3",d:"APPRET UVA AEROSOL",c:0.3,ppg:41.15,pp:58.9,cb:null},
{r:"D8092/E1",d:"PRIMAIRE D'ACCROCHAGE REACTIF",c:1,ppg:51.91,pp:39.25,cb:null},
{r:"D831/E1",d:"UNIVERSEL SABLE 1EL",c:1,ppg:37.8,pp:25.5,cb:null},
{r:"D831/E3",d:"UNIVERSEL SABLE 1EL",c:3,ppg:88.16,pp:83.5,cb:null},
{r:"D834/E3",d:"DP40 APPRET EPOXY",c:3,ppg:41.16,pp:100.5,cb:null},
{r:"D835/E3",d:"DP42 DIL.DURCIS.D835",c:3,ppg:23.16,pp:44.7,cb:null},
{r:"D8410/E0.4",d:"PRIMAIRE EPOXY 2K",c:0.4,ppg:25.34,pp:17.72,cb:null},
{r:"D8416/E0.4",d:"APPRET AEROSOL BLANC 1K",c:0.4,ppg:15.15,pp:17.5,cb:null},
{r:"D8421/E0.4",d:"AEROSOL APPRET 1K GRIS CLAIR G5",c:0.4,ppg:15.15,pp:20.5,cb:null},
{r:"D8424/E0.4",d:"AEROSOL APPRET 1K GRIS G6",c:0.4,ppg:15.15,pp:17.5,cb:null},
{r:"D8426/E0.4",d:"AEROSOL APPRET 1K GRIS FONCE G7",c:0.4,ppg:15.15,pp:21.5,cb:null},
{r:"D8470/E0.4",d:"WASH PRIMAIRE SANS CHROMATE",c:0.4,ppg:25.34,pp:17.72,cb:null},
{r:"D8501/E1",d:"APPRET 2K DP4000 BLANC G1",c:1,ppg:46.68,pp:40.5,cb:47.5},
{r:"D8505/E3",d:"APPRET 2K DP4000 GRIS CLAIR G5",c:3,ppg:139.88,pp:121.5,cb:139.99},
{r:"D8507/E1",d:"APPRET 2K DP4000 GRIS FONCE G7",c:1,ppg:46.68,pp:40.5,cb:47.5},
{r:"D8521/E3",d:"APPRET GARNISSANT 2K G01",c:3,ppg:98.56,pp:95.5,cb:107.5},
{r:"D8525/E3",d:"APPRET GARNISSANT 2K G05",c:3,ppg:98.56,pp:95.5,cb:107.5},
{r:"D8527/E3",d:"APPRET GARNISSANT 2K G07",c:3,ppg:98.56,pp:95.5,cb:107.5},
{r:"D854/E3",d:"APPRET 2K TRANSPARENT SEALER",c:3,ppg:105.53,pp:86.03,cb:null},
{r:"D8541/E1",d:"APPRET RAPID BUILD BLANC",c:1,ppg:36.04,pp:42.57,cb:null},
{r:"D8545/E0.8",d:"APPRET RAPID BUILD GRIS",c:0.8,ppg:28.83,pp:34.06,cb:null},
{r:"D8545/E1",d:"APPRET RAPID BUILD GRIS",c:1,ppg:36.04,pp:42.57,cb:null},
{r:"D8545/E2",d:"APPRET RAPID BUILD GRIS",c:2,ppg:72.07,pp:85.12,cb:null},
{r:"D8547/E1",d:"APPRET RAPID BUILD GRIS FONCE",c:1,ppg:36.04,pp:42.57,cb:null},
{r:"D8561/E3",d:"APPRET SECHAGE AIR DP7000 G1",c:3,ppg:88.71,pp:157.5,cb:null},
{r:"D8565/E3",d:"APPRET SECHAGE AIR DP7000 G5",c:3,ppg:88.94,pp:157.5,cb:null},
{r:"D8567/E3",d:"APPRET SECHAGE AIR DP7000 G7",c:3,ppg:88.71,pp:157.5,cb:null},
{r:"D8115/E1",d:"VERNIS MAT",c:1,ppg:72.01,pp:31.95,cb:66.95,pr:true},
{r:"D8117/E1",d:"VERNIS SATIN",c:1,ppg:72.01,pp:31.95,cb:66.95,pr:true},
{r:"D8122/E5",d:"VERNIS UHS CERAMIQUE",c:5,ppg:242.95,pp:273.84,cb:null},
{r:"D8131/E5",d:"VERNIS UHS 15MIN BAS COV",c:5,ppg:104.57,pp:112.5,cb:144.5,pr:true},
{r:"D8135/E1",d:"VERNIS RAPIDE UHS",c:1,ppg:50.34,pp:52.22,cb:null},
{r:"D8135/E5",d:"VERNIS RAPIDE UHS",c:5,ppg:226.51,pp:185.0,cb:null},
{r:"D8163/E0.4",d:"VERNIS 2K",c:0.4,ppg:21.45,pp:17.72,cb:null},
{r:"D8173/E5",d:"VERNIS PREMIUM UHS",c:5,ppg:226.64,pp:209.5,cb:239.99},
{r:"D8175/E5",d:"VERNIS UHS SUPER RAPIDE SR",c:5,ppg:222.05,pp:188.5,cb:225},
{r:"D8176/E5",d:"VERNIS RAPIDE HAUTE PERFORMANCE",c:5,ppg:222.05,pp:188.5,cb:null},
{r:"D8177/E5",d:"VERNIS UHS SECHAGE AIR",c:5,ppg:158.24,pp:169.65,cb:245,pr:true},
{r:"D8199/E0.33",d:"ROUGE RUBY",c:0.3,ppg:189.26,pp:82.5,cb:null},
{r:"D880/E5",d:"VERNIS HS",c:5,ppg:234.22,pp:205.17,cb:null},
{r:"D802/E1",d:"DELTRON DURCISSEUR",c:1,ppg:14.27,pp:37.88,cb:null},
{r:"D803/E0.5",d:"DURC COMPACT RAPIDE MS",c:0.5,ppg:49.44,pp:29.3,cb:null},
{r:"D803/E1",d:"DURC COMPACT RAPIDE MS",c:1,ppg:78.46,pp:46.43,cb:null},
{r:"D803/E3",d:"DURC COMPACT RAPIDE MS",c:3,ppg:220.11,pp:126.42,cb:null},
{r:"D8216/E1",d:"DURCISSEUR UHS EXPRESS",c:1,ppg:89.86,pp:64.5,cb:72.9},
{r:"D8217/E1",d:"DURCISSEUR UHS RAPIDE",c:1,ppg:98.86,pp:64.5,cb:69.9},
{r:"D8217/E2.5",d:"DURCISSEUR UHS RAPIDE",c:2.5,ppg:224.6,pp:153.19,cb:166.9},
{r:"D8218/E1",d:"DURCISSEUR UHS STANDARD",c:1,ppg:98.86,pp:64.33,cb:null},
{r:"D8218/E2.5",d:"DURCISSEUR UHS STANDARD",c:2.5,ppg:224.6,pp:153.19,cb:162.99},
{r:"D8219/E1",d:"DURCISSEUR UHS LENT",c:1,ppg:89.86,pp:65.3,cb:null},
{r:"D8237/E1",d:"DURCISSEUR ACCELERATEUR HS",c:1,ppg:52.25,pp:45.5,cb:57},
{r:"D8238/E1",d:"DURCISSEUR HS RAPIDE",c:1,ppg:53.91,pp:45.5,cb:53},
{r:"D8239/E1",d:"DURCISSEUR HS LENT",c:1,ppg:55.49,pp:61.27,cb:53},
{r:"D8254/E2.5",d:"DURCISSEUR UHS 2.5L 15MIN",c:2.5,ppg:99.14,pp:95.5,cb:113.3},
{r:"D8255/E2.5",d:"DURCISSEUR ETE UHS 2.5L 15MIN",c:2.5,ppg:108.37,pp:85.95,cb:113.3,pr:true},
{r:"D8270/E1",d:"DURCISSEUR DP7000",c:1,ppg:85.43,pp:67.5,cb:null},
{r:"D8302/E2.5",d:"DURCISSEUR UHS PREMIUM",c:2.5,ppg:166.45,pp:130.5,cb:159.9},
{r:"D8305/E2.5",d:"DURCISSEUR UHS SR VERNIS 5MIN",c:2.5,ppg:164.31,pp:130.5,cb:148.5},
{r:"D8307/E2.5",d:"DURCISSEUR UHS PREMIUM 2.5L",c:2.5,ppg:138.14,pp:130.5,cb:143.5},
{r:"D8308/E2.5",d:"DURCISSEUR UHS RAPIDE PREMIUM",c:2.5,ppg:134.83,pp:130.5,cb:143.5},
{r:"D841/E0.5",d:"DURC COMPACT STAND",c:0.5,ppg:49.44,pp:27.92,cb:null},
{r:"D841/E1",d:"DURC COMPACT STAND",c:1,ppg:16.63,pp:44.29,cb:null},
{r:"D841/E3",d:"DURC COMPACT STAND",c:3,ppg:220.11,pp:120.54,cb:null},
{r:"D861/E1",d:"DUR COMPACT MS LENT",c:1,ppg:78.46,pp:41.99,cb:null},
{r:"D863/E1",d:"DURCISSEUR ACCELERE",c:1,ppg:89.51,pp:42.5,cb:null},
{r:"D863/E3",d:"DURC ACCELERE 3L",c:3,ppg:251.15,pp:126.42,cb:null},
{r:"D864/E1",d:"DURC MS ACCELERE",c:1,ppg:79.79,pp:56.05,cb:null},
{r:"D897/E1",d:"DURCISSEUR UHS",c:1,ppg:79.04,pp:62.44,cb:null},
{r:"D807/E1",d:"DILUANT STANDARD",c:1,ppg:9.94,pp:17.5,cb:null},
{r:"D807/E5",d:"DILUANT STANDARD",c:5,ppg:136.35,pp:55.5,cb:66.5},
{r:"D808/E1",d:"DILUANT RAPIDE",c:1,ppg:34.55,pp:17.5,cb:null},
{r:"D808/E5",d:"DILUANT RAPIDE",c:5,ppg:136.35,pp:55.5,cb:66.5},
{r:"D812/E1",d:"DILUANT LENT",c:1,ppg:9.96,pp:17.5,cb:null},
{r:"D812/E5",d:"DILUANT LENT",c:5,ppg:136.35,pp:55.5,cb:null},
{r:"D8293/E1",d:"DILUANT REACTIF",c:1,ppg:52.87,pp:25.86,cb:null},
{r:"D832/E1",d:"UNIVERSEL REACTIF",c:1,ppg:28.41,pp:14.5,cb:null},
{r:"D832/E3",d:"UNIVERSEL REACTIF",c:3,ppg:64.84,pp:40.5,cb:null},
{r:"D833/E3",d:"UNIV REAC ANTIBLUSH",c:3,ppg:70.03,pp:41.12,cb:null},
{r:"D8430/E1",d:"DILUANT POUR RACCORD",c:1,ppg:35.05,pp:21.8,cb:34},
{r:"D851/E1",d:"RACCORDEUR DELT BC",c:1,ppg:60.0,pp:23.91,cb:null},
{r:"D868/E1",d:"DIL RACCORDEUR DG",c:1,ppg:55.16,pp:19.5,cb:null},
{r:"D868/E5",d:"DIL RACCORDEUR DG",c:5,ppg:221.05,pp:76.93,cb:null},
{r:"D869/E1",d:"DILUANT RETARDER",c:1,ppg:34.55,pp:17.93,cb:null},
{r:"D8701/E2.5",d:"DILUANT ADDITIF STANDARD",c:2.5,ppg:92.61,pp:44.5,cb:57.8},
{r:"D8702/E2.5",d:"DILUANT ADDITIF LENT",c:2.5,ppg:92.61,pp:44.5,cb:57.8},
{r:"D8714/E2.5",d:"DILUANT ACCELERATEUR",c:2.5,ppg:97.18,pp:40.63,cb:72},
{r:"D8715/E2.5",d:"DILUANT ACCELERE",c:2.5,ppg:65.68,pp:40.5,cb:47.5},
{r:"D8717/E5",d:"DILUANT RAPIDE",c:5,ppg:156.55,pp:77.44,cb:88.5},
{r:"D8718/E5",d:"DILUANT STANDARD",c:5,ppg:103.12,pp:77.5,cb:88.5},
{r:"D8719/E5",d:"DILUANT LENT",c:5,ppg:153.5,pp:77.5,cb:null},
{r:"D8727/E1",d:"DILUANT STANDARD DP7000",c:1,ppg:27.64,pp:18.5,cb:null},
{r:"D8728/E1",d:"DILUANT HAUTES TEMPERATURES DP7000",c:1,ppg:27.64,pp:18.7,cb:null},
{r:"D8731/E0.4",d:"DILUANT RACCORD AEROSOL 400ML",c:0.4,ppg:41.71,pp:9.5,cb:21},
{r:"D8745/E1",d:"DILUANT ACCELERE SR VERNIS 5MIN",c:1,ppg:51.14,pp:18.5,cb:28.9},
{r:"D8746/E1",d:"DILUANT ACCELERE SR HT VERNIS 5MIN",c:1,ppg:51.14,pp:16.5,cb:null},
{r:"D8747/E2.5",d:"DILUANT ACCELERE",c:2.5,ppg:127.74,pp:40.63,cb:null},
{r:"D8752/E1",d:"DILUANT POUR APPRET EPOXY",c:1,ppg:29.94,pp:15.49,cb:null},
{r:"D8757/E2.5",d:"DILUANT STANDARD POUR VERNIS PREMIUM",c:2.5,ppg:90.86,pp:45.5,cb:58.5},
{r:"D8758/E2.5",d:"DILUANT LENT POUR VERNIS PREMIUM",c:2.5,ppg:90.86,pp:40.64,cb:58.5},
{r:"T494/E2",d:"DILUANT ENVIROBASE HP",c:2,ppg:16.74,pp:9.11,cb:17.5},
{r:"T494/E5",d:"DILUANT ENVIROBASE HP",c:5,ppg:33.49,pp:21.68,cb:36.5},
{r:"T495/E2",d:"DILUANT LENT ENVIROBASE HP",c:2,ppg:18.95,pp:12.88,cb:null},
{r:"T400/E2",d:"BLANC",c:2,ppg:188.88,pp:155.5,cb:null},
{r:"T402/E0.5",d:"BLANC DE NUANCAGE",c:0.5,ppg:47.31,pp:43.5,cb:48.95},
{r:"T403/E0.5",d:"BLANC MICRO",c:0.5,ppg:51.73,pp:40.5,cb:57},
{r:"T404/E0.5",d:"NOIR BLEUTE DE NUANCAGE",c:0.5,ppg:47.31,pp:42.5,cb:48.95},
{r:"T4040/E0.5",d:"ORANGE FLASH",c:0.5,ppg:71.5,pp:67.5,cb:null},
{r:"T405/E0.5",d:"NOIR GRAPHITE",c:0.5,ppg:51.5,pp:45.5,cb:48.95},
{r:"T406/E1",d:"NOIR BLEUTE",c:1,ppg:94.47,pp:79.5,cb:89.9},
{r:"T407/E2",d:"JET BLACK",c:2,ppg:205.88,pp:155.5,cb:null},
{r:"T409/E2",d:"NOIR PROFOND",c:2,ppg:206.82,pp:155.5,cb:159},
{r:"T411/E1",d:"BLEU",c:1,ppg:94.47,pp:79.5,cb:89.5},
{r:"T412/E1",d:"BLEU TRANSPARENT",c:1,ppg:94.47,pp:79.5,cb:88.9},
{r:"T413/E1",d:"BLEU CLAIR",c:1,ppg:94.47,pp:79.5,cb:89.5},
{r:"T414/E2",d:"BLEU ROUGEATRE",c:2,ppg:188.88,pp:155.5,cb:null},
{r:"T415/E0.5",d:"BLEU DE NUANCAGE",c:0.5,ppg:47.31,pp:42.5,cb:48.5},
{r:"T421/E0.5",d:"OLIVE",c:0.5,ppg:47.31,pp:43.5,cb:48.5},
{r:"T422/E0.5",d:"OXYDE JAUNE",c:0.5,ppg:47.31,pp:43.5,cb:null},
{r:"T423/E0.5",d:"OXYDE JAUNE DE NUANCAGE",c:0.5,ppg:47.31,pp:43.5,cb:48.5},
{r:"T425/E0.5",d:"JAUNE PERMANENT",c:0.5,ppg:51.5,pp:43.5,cb:48.5},
{r:"T426/E0.5",d:"JAUNE ORGANIQUE",c:0.5,ppg:51.5,pp:43.5,cb:48.5},
{r:"T427/E1",d:"JAUNE",c:1,ppg:118.33,pp:90.5,cb:102.95},
{r:"T4281/E0.5",d:"JAUNE OPAQUE",c:0.5,ppg:52.55,pp:51.5,cb:48.5},
{r:"T429/E0.5",d:"OR JAUNE TRANSPARENT",c:0.5,ppg:47.31,pp:43.5,cb:48.5},
{r:"T430/E1",d:"VERT TRANSPARENT",c:1,ppg:103.46,pp:90.5,cb:99.95},
{r:"T431/E1",d:"VERT PHTHALO",c:1,ppg:103.46,pp:90.5,cb:99.95},
{r:"T432/E1",d:"OXYDE ROUGE TRANSPARENT",c:1,ppg:94.47,pp:79.5,cb:89.5},
{r:"T433/E0.5",d:"ORANGE VIF",c:0.5,ppg:51.5,pp:43.5,cb:48.5},
{r:"T435/E1",d:"ROUGE SAUMON",c:1,ppg:102.98,pp:79.5,cb:99.95},
{r:"T436/E0.5",d:"OXYDE ROUGE",c:0.5,ppg:47.31,pp:43.5,cb:48.5},
{r:"T438/E1",d:"ROSE",c:1,ppg:103.93,pp:85.5,cb:99.95},
{r:"T440/E0.5",d:"OXYDE ROUGE DE NUANCAGE",c:0.5,ppg:47.31,pp:43.5,cb:48.5},
{r:"T441/E0.5",d:"ROUGE CARMIN",c:0.5,ppg:51.5,pp:43.5,cb:48.5},
{r:"T442/E0.5",d:"BRUN",c:0.5,ppg:51.5,pp:43.5,cb:48.5},
{r:"T443/E1",d:"VIOLET",c:1,ppg:94.47,pp:79.5,cb:89.95},
{r:"T444/E1",d:"BORDEAUX",c:1,ppg:102.98,pp:87.5,cb:99.95},
{r:"T445/E0.5",d:"MAGENTA TRANSPARENT",c:0.5,ppg:51.5,pp:43.5,cb:48.5},
{r:"T447/E1",d:"BRILLANT ROUGE",c:1,ppg:118.33,pp:87.5,cb:99.95},
{r:"T448/E1",d:"RUSSET",c:1,ppg:112.17,pp:87.5,cb:99.95},
{r:"T490/E1",d:"INCOLORE",c:1,ppg:94.47,pp:79.5,cb:89.9},
{r:"T491/E1",d:"BASE A MATER",c:1,ppg:94.47,pp:79.5,cb:89.9},
{r:"T451/E0.5",d:"BLANC NACRE EXTRA FIN",c:0.5,ppg:71.5,pp:61.5,cb:69.99},
{r:"T452/E0.5",d:"BLANC NACRE FIN",c:0.5,ppg:71.5,pp:61.5,cb:69.99},
{r:"T453/E1",d:"BLANC NACRE",c:1,ppg:143.03,pp:120.5,cb:133.95},
{r:"T454/E1",d:"ROUGE BRILLANT NACRE",c:1,ppg:155.92,pp:120.5,cb:129.99},
{r:"T455/E0.5",d:"BLEU NACRE FIN",c:0.5,ppg:71.5,pp:61.5,cb:69.99},
{r:"T456/E1",d:"BLEU NACRE",c:1,ppg:143.03,pp:120.5,cb:139.99},
{r:"T457/E0.5",d:"VERT NACRE",c:0.5,ppg:71.5,pp:61.5,cb:69.99},
{r:"T459/E1",d:"CUIVRE NACRE",c:1,ppg:155.92,pp:120.5,cb:135.9},
{r:"T460/E0.5",d:"JAUNE NACRE",c:0.5,ppg:71.5,pp:63.5,cb:71.99},
{r:"T461/E0.5",d:"JAUNE DOREE NACRE",c:0.5,ppg:71.5,pp:63.5,cb:71.99},
{r:"T462/E1",d:"ROUGE FIN NACRE",c:1,ppg:155.92,pp:120.5,cb:133.95},
{r:"T465/E0.5",d:"ROUGE NACRE",c:0.5,ppg:71.5,pp:63.5,cb:71.5},
{r:"T466/E0.5",d:"ORANGE NACRE",c:0.5,ppg:71.5,pp:63.5,cb:72.5},
{r:"T468/E0.5",d:"MAUVE NACRE",c:0.5,ppg:71.5,pp:63.5,cb:71.5},
{r:"T471/E2",d:"ALUMINIUM EXTRA FIN",c:2,ppg:200.15,pp:155.5,cb:159},
{r:"T472/E2",d:"ALUMINIUM LENTICULAIRE FIN",c:2,ppg:200.16,pp:155.5,cb:159},
{r:"T473/E2",d:"ALUMINIUM GRAIN MOYEN",c:2,ppg:200.15,pp:155.5,cb:159},
{r:"T474/E1",d:"ALUMINIUM GRAIN FIN",c:1,ppg:100.11,pp:79.5,cb:89.5},
{r:"T475/E2",d:"ALUMINIUM LENTICULAIRE MOYEN",c:2,ppg:200.15,pp:155.5,cb:159},
{r:"T476/E2",d:"ALUMINIUM LENTICULAIRE GROS",c:2,ppg:200.15,pp:155.5,cb:159},
{r:"T477/E1",d:"ALUMINIUM EXTRA GROS",c:1,ppg:100.2,pp:79.5,cb:89.9},
{r:"T479/E1",d:"ALUMINIUM DOLLAR ARGENTE GROS",c:1,ppg:100.11,pp:79.5,cb:89.9},
{r:"T4042/E0.5",d:"BLEU ALUMINIUM",c:0.5,ppg:71.5,pp:80.5,cb:75.95},
{r:"T4705/E0.5",d:"ALUMINIUM LIQUIDE 2",c:0.5,ppg:224.37,pp:127.5,cb:null},
{r:"T489/E0.5",d:"ALUMINIUM DORE MOYEN",c:0.5,ppg:71.5,pp:63.5,cb:69.99},
{r:"T4037/E0.25",d:"SILVER GLASS FLAKE",c:0.25,ppg:179.37,pp:67.5,cb:null},
{r:"T4000/E0.5",d:"ARGENT CRISTAL",c:0.5,ppg:193.13,pp:120.5,cb:128.9},
{r:"T4001/E0.5",d:"DORE",c:0.5,ppg:193.13,pp:100.5,cb:128.9},
{r:"T4002/E0.5",d:"ROUGE ECLAT",c:0.5,ppg:193.13,pp:120.5,cb:128.9},
{r:"T4003/E0.5",d:"BLEU GALAXIE",c:0.5,ppg:193.13,pp:100.5,cb:128.9},
{r:"T4004/E0.5",d:"VERT STELLAIRE",c:0.5,ppg:193.13,pp:120.5,cb:128.9},
{r:"T4005/E0.5",d:"ROUGE SOLAIRE",c:0.5,ppg:193.13,pp:120.5,cb:128.9},
{r:"T4006/E0.5",d:"CUIVRE FLAMBE",c:0.5,ppg:193.13,pp:120.5,cb:128.9},
{r:"T4007/E0.25",d:"TURQUOISE COSMIQUE",c:0.25,ppg:96.61,pp:65.5,cb:null},
{r:"T4008/E0.25",d:"REVE AMETHYSTE",c:0.25,ppg:96.61,pp:65.5,cb:87.9},
{r:"T4018/E0.25",d:"SILVER PRISM",c:0.25,ppg:502.21,pp:392.5,cb:null},
{r:"T4020/E0.25",d:"VERT A POURPRE",c:0.25,ppg:490.42,pp:392.5,cb:null},
{r:"T4021/E0.25",d:"ARGENT A VERT",c:0.25,ppg:490.42,pp:392.5,cb:null},
{r:"T4022/E0.25",d:"OR A ARGENT",c:0.25,ppg:490.42,pp:392.61,cb:null},
{r:"T4023/E0.25",d:"CIAN A POURPRE",c:0.25,ppg:490.42,pp:392.61,cb:null},
{r:"T4024/E0.25",d:"BLEU A ROUGE",c:0.25,ppg:490.42,pp:392.61,cb:null},
{r:"T4025/E0.25",d:"MAGENTA A OR",c:0.25,ppg:490.42,pp:392.61,cb:null},
{r:"T4026/E0.25",d:"ROUGE A OR",c:0.25,ppg:490.42,pp:392.61,cb:null},
{r:"T4032/E0.25",d:"FANTAISIE VIOLETTE",c:0.25,ppg:96.61,pp:67.5,cb:79.5},
{r:"T4033/E0.25",d:"FEU ARCTIQUE",c:0.25,ppg:96.61,pp:67.5,cb:79.5},
{r:"T4034/E0.25",d:"AUBE TROPICALE",c:0.25,ppg:96.61,pp:67.5,cb:null},
{r:"T4035/E0.25",d:"LAPIS SUNLIGHT",c:0.25,ppg:96.61,pp:67.5,cb:null},
{r:"T4311/E0.5",d:"HC GREEN BLUE",c:0.5,ppg:51.98,pp:45.5,cb:null},
{r:"T4341/E0.5",d:"HC TRANSOXIDE RED",c:0.5,ppg:51.98,pp:53.5,cb:null},
{r:"T4342/E0.5",d:"HC MAGENTA",c:0.5,ppg:56.61,pp:53.5,cb:null},
{r:"T4343/E0.5",d:"HC ORGANIC RED",c:0.5,ppg:61.7,pp:53.5,cb:null},
{r:"D820/E1",d:"PRIMAIRE D'ADHERENCE POUR PLASTIQUES",c:1,ppg:69.18,pp:25.5,cb:32.5},
{r:"D8420/E0.4",d:"AEROSOL D'ADHERENCE",c:0.4,ppg:45.44,pp:21.5,cb:null},
{r:"D8434/E1",d:"NETTOYANT SUPPORT PLASTIQUE",c:1,ppg:20.92,pp:16.5,cb:null},
{r:"D846/E1",d:"DX103 DEGRAISSANT PLASTIQUE",c:1,ppg:20.92,pp:16.5,cb:null},
{r:"D8740/E1",d:"ADDITIF POUR PRIMAIRE PLASTIQUE",c:1,ppg:69.18,pp:44.1,cb:42},
{r:"D814/E1",d:"FLEXIBILISATEUR",c:1,ppg:73.05,pp:35.39,cb:45},
{r:"D818/E0.25",d:"ACCELERATEUR SECHAGE AIR",c:0.25,ppg:35.67,pp:15.74,cb:null},
{r:"D819/E1",d:"FLEXIBILISATEUR MAT",c:1,ppg:114.64,pp:55.84,cb:45.99},
{r:"D8260/E0.5",d:"ACTIVATEUR CONVERTISSEUR MOTEUR",c:0.5,ppg:56.1,pp:30.5,cb:null},
{r:"T510/E1",d:"CONVERTISSEUR COMPARTIMENT MOTEUR",c:1,ppg:129.01,pp:81.31,cb:null},
{r:"D8011/E1",d:"CONVERTISSEUR COMPARTIMENT MOTEUR",c:1,ppg:137.87,pp:79.69,cb:null},
{r:"D6000/E3.5",d:"BLANC BRILLANT DIRECT",c:3.5,ppg:423.86,pp:249.0,cb:288.5},
{r:"D6001/E1",d:"NOIR",c:1,ppg:149.36,pp:80.0,cb:89.5},
{r:"D6002/E1",d:"NOIR ANTHRACITE",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6003/E1",d:"GRAPHITE",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6020/E1",d:"BLEU INTENSE",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6021/E1",d:"INDIGO",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6022/E1",d:"BLEU AZUR",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6023/E1",d:"TURQUOISE",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6060/E1",d:"OXYDE JAUNE",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6061/E1",d:"JAUNE MOYEN",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6062/E1",d:"AMBRE BRILLANT",c:1,ppg:163.53,pp:80.0,cb:null},
{r:"D6063/E1",d:"JAUNE CLAIR",c:1,ppg:163.53,pp:80.0,cb:null},
{r:"D6080/E1",d:"ROUGE CARDINAL",c:1,ppg:163.53,pp:80.0,cb:null},
{r:"D6081/E1",d:"ROUGE SAUMON",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6082/E1",d:"ROUGE CORAIL",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6083/E1",d:"MAGENTA",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6084/E1",d:"BORDEAUX",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6085/E1",d:"ROUGE INTENSE",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6086/E1",d:"MARRON",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D6087/E1",d:"VIOLET",c:1,ppg:149.36,pp:80.0,cb:null},
{r:"D843/E1",d:"AGENT TEXTURANT",c:1,ppg:105.07,pp:63.98,cb:null},
{r:"D844/E1",d:"ADDITIF GRAIN CUIR",c:1,ppg:114.22,pp:63.98,cb:null},
{r:"D8456/E1",d:"BASE A MATER",c:1,ppg:96.14,pp:44.39,cb:53.9},
{r:"T4900/E2",d:"ONE VISIT MODIFIER STANDARD",c:2,ppg:266.51,pp:412.15,cb:null},
{r:"T4904/E1",d:"RACCORDEUR ADJUSTEUR",c:1,ppg:133.26,pp:85.5,cb:null},
{r:"T4910/E2",d:"ONE VISIT MODIFIER HD",c:2,ppg:266.51,pp:412.15,cb:null},
{r:"T492/E1",d:"ADDITIF HAUTE PERFORMANCE",c:1,ppg:38.23,pp:27.5,cb:28.5}
];

const IDX={};
DB.forEach(p=>{IDX[p.r.toUpperCase()]=p;});

const FRANCO_PPG=500,FRANCO_PP=450,FRANCO_CB=500;

function parseInput(text){
  return text.trim().split('\n').filter(l=>l.trim()).map(line=>{
    line=line.trim();
    const m=line.match(/^([A-Za-z0-9\/\.\-]+)\s*[;,\s]\s*(\d+(?:[.,]\d+)?)$/);
    if(m) return {ref:m[1].toUpperCase(),qty:parseFloat(m[2].replace(',','.')),raw:line};
    const m2=line.match(/^(.+?)\s+(\d+(?:[.,]\d+)?)$/);
    if(m2) return {ref:m2[1].trim().toUpperCase(),qty:parseFloat(m2[2].replace(',','.')),raw:line};
    return {ref:line.toUpperCase(),qty:1,raw:line};
  });
}

function calculate(){
  const text=document.getElementById('inputArea').value;
  if(!text.trim()) return;
  const parsed=parseInput(text);
  const lines=parsed.map(({ref,qty,raw})=>({ref,qty,raw,prod:IDX[ref]||null}));

  let totalPPG=0,weightPPG=0,totalPP=0,refsPP=0,totalCB=0,refsCB=0,refsFound=0,refsNF=0;

  const lineResults=lines.map(({ref,qty,prod})=>{
    if(!prod){refsNF++;return{ref,qty,prod:null,ppgT:null,ppT:null,cbT:null,winner:null};}
    refsFound++;
    const ppgT=prod.ppg*qty;
    const ppT=prod.pp!=null?prod.pp*qty:null;
    const cbT=prod.cb!=null?prod.cb*qty:null;
    totalPPG+=ppgT; weightPPG+=prod.c*qty;
    if(ppT!=null){totalPP+=ppT;refsPP++;}
    if(cbT!=null){totalCB+=cbT;refsCB++;}
    const cands={ppg:ppgT};
    if(ppT!=null)cands.pp=ppT;
    if(cbT!=null)cands.cb=cbT;
    const winner=Object.keys(cands).reduce((a,b)=>cands[a]<=cands[b]?a:b);
    return{ref,qty,prod,ppgT,ppT,cbT,winner};
  });

  const francoOkPPG=weightPPG>=FRANCO_PPG;
  const francoOkPP=totalPP>=FRANCO_PP;
  const francoOkCB=totalCB>=FRANCO_CB;
  // Un panier partiel est exclu du classement global : il serait artificiellement moins cher.
  const totals={ppg:totalPPG};
  if(refsFound>0 && refsPP===refsFound)totals.pp=totalPP;
  if(refsFound>0 && refsCB===refsFound)totals.cb=totalCB;
  const bestOverall=Object.keys(totals).reduce((a,b)=>totals[a]<=totals[b]?a:b);
  const bestLineTotal=lineResults.reduce((sum,l)=>{
    if(!l.prod)return sum;
    const mins=[l.ppgT,l.ppT,l.cbT].filter(v=>v!=null);
    return sum+Math.min(...mins);
  },0);
  const savings=totalPPG-bestLineTotal;

  renderResults(lineResults,{totalPPG,weightPPG,totalPP,refsPP,totalCB,refsCB,francoOkPPG,francoOkPP,francoOkCB,bestOverall,savings,refsFound,refsNF,bestLineTotal});
}

function fIcon(ok){return ok?'✅':'⚠️';}
function fClass(ok){return ok?'ok':'warn';}
function fText(key,wkg,wpp,wcb,okPPG,okPP,okCB){
  if(key==='ppg')return okPPG?`Franco atteint (${wkg.toFixed(0)} kg / 500 kg)`:`Non atteint (${wkg.toFixed(0)} kg — il manque ${(500-wkg).toFixed(0)} kg)`;
  if(key==='pp') return okPP ?`Franco atteint (${wpp.toFixed(0)} € / 450 €)`:`Non atteint (${wpp.toFixed(0)} € — il manque ${(450-wpp).toFixed(0)} €)`;
  if(key==='cb') return okCB ?`Franco atteint (${wcb.toFixed(0)} € / 500 €)`:`Non atteint (${wcb.toFixed(0)} € — il manque ${(500-wcb).toFixed(0)} €)`;
}

function renderResults(lines,s){
  document.getElementById('emptyState').style.display='none';
  const res=document.getElementById('results');
  res.style.display='flex';
  const names={ppg:'PPG Direct',pp:'Promopaint',cb:'Colorbox'};

  function card(key,total,refs,francoOk){
    const isBest=s.bestOverall===key;
    const noData=refs===0&&key!=='ppg';
    const incomplete=key!=='ppg' && refs>0 && refs<s.refsFound;
    if(noData) return `<div class="summary-card ${key}" style="opacity:0.4"><div class="card-header"><div class="card-name card-color">${names[key]}</div></div><div class="card-total" style="color:var(--muted);font-size:16px">Aucune réf dispo</div></div>`;
    return `<div class="summary-card ${key}"${isBest?` style="border-color:var(--${key}-col)"`:''}>${isBest?'<div class="best-badge">🏆 Meilleur panier complet</div>':''}
      <div class="card-header"><div class="card-name card-color">${names[key]}</div><div class="card-refs">${key==='ppg'?s.refsFound:refs} réf(s)</div></div>
      <div class="card-total card-color">${total.toFixed(2)} €</div>
      ${incomplete?`<div class="card-franco warn">⚠ Panier incomplet - exclu du classement (${s.refsFound-refs} prix manquant(s))</div>`:`<div class="card-franco ${fClass(francoOk)}">${fIcon(francoOk)} ${fText(key,s.weightPPG,s.totalPP,s.totalCB,s.francoOkPPG,s.francoOkPP,s.francoOkCB)}</div>`}
    </div>`;
  }

  const reco=`<div class="reco-bar">
    <div class="reco-icon">💡</div>
    <div class="reco-text">
      <h3>Meilleur prix global : ${names[s.bestOverall]}</h3>
      <p>En choisissant le meilleur fournisseur <strong>ligne par ligne</strong>, le total optimal est <strong>${s.bestLineTotal.toFixed(2)} €</strong>.${s.refsNF>0?` <span style="color:var(--yellow)">⚠ ${s.refsNF} réf(s) non trouvée(s) dans la base.</span>`:''}</p>
    </div>
    <div><div class="eco-amount">+${s.savings.toFixed(2)} €</div><div class="eco-label">économie vs tout PPG</div></div>
  </div>`;

  let rows='';
  lines.forEach(l=>{
    if(!l.prod){
      rows+=`<tr class="not-found-row"><td><span class="ref-tag" style="color:var(--red)">${l.ref}</span></td><td colspan="6"><span class="not-found-tag">⚠ Référence non trouvée dans la base</span></td></tr>`;
      return;
    }
    const pr=l.prod.pr?` <span style="font-size:10px;color:var(--yellow)">-10%</span>`:'';
    const ppgCell=`<span class="price-tag ppg${l.winner==='ppg'?' best':''}">${l.ppgT.toFixed(2)} €</span>`;
    const ppCell=l.ppT!=null?`<span class="price-tag pp${l.winner==='pp'?' best':''}">${l.ppT.toFixed(2)} €</span>${pr}`:`<span class="price-tag na">—</span>`;
    const cbCell=l.cbT!=null?`<span class="price-tag cb${l.winner==='cb'?' best':''}">${l.cbT.toFixed(2)} €</span>`:`<span class="price-tag na">—</span>`;
    rows+=`<tr>
      <td><span class="ref-tag">${l.ref}</span></td>
      <td style="font-size:13px">${l.prod.d}</td>
      <td class="qty-tag">${l.qty} × ${l.prod.c}L</td>
      <td style="text-align:right">${ppgCell}</td>
      <td style="text-align:right">${ppCell}</td>
      <td style="text-align:right">${cbCell}</td>
      <td style="text-align:center"><span class="winner-tag ${l.winner}">🏆 ${names[l.winner]}</span></td>
    </tr>`;
  });

  res.innerHTML=`
    <div class="summary-grid">${card('ppg',s.totalPPG,s.refsFound,s.francoOkPPG)}${card('pp',s.totalPP,s.refsPP,s.francoOkPP)}${card('cb',s.totalCB,s.refsCB,s.francoOkCB)}</div>
    ${reco}
    <div><div class="section-title">Détail ligne par ligne <span class="section-badge">${lines.length} ligne(s)</span></div></div>
    <div style="border:1px solid var(--border);border-radius:12px;overflow:hidden">
      <table class="detail-table">
        <thead><tr>
          <th>Référence</th><th>Désignation</th><th>Qté</th>
          <th class="right">PPG Direct</th><th class="right">Promopaint</th><th class="right">Colorbox</th>
          <th style="text-align:center">Meilleur</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function reset(){
  document.getElementById('inputArea').value='';
  document.getElementById('emptyState').style.display='flex';
  const r=document.getElementById('results');
  r.style.display='none';r.innerHTML='';
}

document.getElementById('inputArea').addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter')calculate();
});
