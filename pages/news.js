import React, { Fragment } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Nav } from '../components/Navbar';
import { SEO, navigation } from '../config/config';

const icurePhotos = [
  {
    src: "/images/news/icure-2026-abu-dhabi-eamc.jpg",
    alt: "Mohammad Alhussan and Aurelio Loris Canino at the 3rd European Arab Medical Congress in Abu Dhabi"
  },
  {
    src: "/images/news/icure-2026-dubai-gitex.jpg",
    alt: "Aurelio and Mohammad outside the Dubai Exhibition Centre at GITEX GLOBAL"
  },
  {
    src: "/images/news/icure-2026-dubai-al-kuwaiti.jpg",
    alt: "Mohammad Alhussan with H.E. Dr Mohamed Al Kuwaiti at GITEX GLOBAL in Dubai"
  },
  {
    src: "/images/news/icure-2026-dubai-council.jpg",
    alt: "Mohammad and H.E. Dr Mohamed Al Kuwaiti at the UAE Cybersecurity Council stand at GITEX GLOBAL"
  },
  {
    src: "/images/news/icure-2026-dubai-forbes.jpg",
    alt: "Aurelio and Mohammad at the entrance to the Forbes Middle East Medical Tourism and Wellness Summit in Dubai"
  },
  {
    src: "/images/news/icure-2026-dubai-research-institute.jpg",
    alt: "Mohammad and Aurelio at the Mohammed Bin Rashid Medical Research Institute in Dubai"
  },
  {
    src: "/images/news/icure-2026-dubai-innovation-center.jpg",
    alt: "Aurelio at Dubai Health’s Center for Innovation and Technology"
  },
  {
    src: "/images/news/icure-2026-dubai-gitex-global.jpg",
    alt: "Mohammad and Aurelio beneath the GITEX GLOBAL sign in Dubai"
  },
  {
    src: "/images/news/icure-2026-dubai-forbes-summit.jpg",
    alt: "Mohammad and Aurelio in front of the speakers’ portraits at the Forbes Middle East summit"
  },
  {
    src: "/images/news/icure-2026-dubai-exhibition.jpg",
    alt: "Mohammad and Aurelio on the exhibition floor in Dubai"
  },
  {
    src: "/images/news/icure-2026-dubai-burj-khalifa.jpg",
    alt: "Aurelio and Mohammad in front of the Burj Khalifa at night in Dubai"
  },
];

export const allNews = [
  {
    date: "December 2026 – Trust2Wear in Dubai and Abu Dhabi with ICURe Explore",
    description: "Dr Aurelio Loris Canino, Trust2Wear’s Entrepreneurial Lead, and PhD candidate Mohammad Alhussan continued their market discovery work in the UAE through Innovate UK’s ICURe Explore programme. They attended LIVX by GITEX GLOBAL and the Forbes Middle East Medical Tourism and Wellness Summit in Dubai, followed by the 3rd European Arab Medical Congress in Abu Dhabi. At GITEX GLOBAL, Mohammad met H.E. Dr Mohamed Al Kuwaiti, Head of Cybersecurity for the UAE Government and Chairman of the UAE Cybersecurity Council (CSC). The team also visited the Mohammed Bin Rashid Medical Research Institute and met with representatives of Dubai Health’s Center for Innovation and Technology, M42 and the CSC. Their discussions focused on how to build secure, reliable wearable medical devices and what patients and clinicians need from them in everyday care.",
    image: icurePhotos[0].src,
    photos: icurePhotos,
    link: "https://trust2wear.com/",
  },

  {
    date: "28-29 October 2026 - Europol EC3 Cyber Innovation Forum, The Hague",
    description: "PhD candidate Yuanyuan Zhou spoke at the Europol EC3 Cyber Innovation Forum 2026, held at Europol’s headquarters in The Hague. Presenting recent SafeNetIoT research under the theme “Forensic Readiness for the IoT Era: Lawful, Explainable and Cross-Border Intelligence for European Law Enforcement”, the talk brought together work on IoT security and privacy, evolving cyber threats and criminal infrastructure, and explored how these findings could support digital investigations.",
    image: "images/news/EuropolYuanyuan.jpg",
    link: "",
    imagePosition: 'center 10%'
  },

  {
    date: "14-16 October 2026 - Bread&Net 2026, Beirut, Lebanon",
    description: "Ammara Yasin attended Bread&Net 2026, SMEX's annual digital rights unconference in Beirut, contributing to two workshops. The first, run by the Internet Society (ISOC), was 'Understanding the Internet Through Data: A Digital Rights Measurements Lab', where she demonstrated how to use internet measurement data in digital rights work. The second, 'Know Who's Watching: Counter-Appropriating Network Infrastructure', was a presentation of her in-progress research, demonstrating how civil society in the WANA region can utilise network measurement techniques to understand surveillance and dependency on foreign infrastructure. Ammara attended as part of her Mozilla Foundation Early Career Fellowship, which is hosted at SMEX.",
    image: "images/news/b&nWorkshop.jpg",
    link: "https://breadandnet.org/",
    imagePosition: 'center 10%'
  },

  {
    date: "14 October 2026 - Internet Measurement Conference (IMC), Karlsruhe, Germany",
    description: "PhD candidate Andrew Losty, as primary author, presented a collaborative paper at the ACM Internet Measurement Conference (IMC) 2026, titled Beyond the Hype: Empirical Analysis of Matter Standard’s Security and Privacy. The paper evaluates the security and privacy of Matter smart-home devices, comparing their behavior with a non-Matter baseline. The research was conducted in collaboration with Northeastern University (USA), the National University of Sciences and Technology (Pakistan), and University College London (UCL). The co-authors were Tianrui Hu, Daniel J. Dubois, Narmeen Shafqat, Aanjhan Ranganathan, David Choffnes, Anna Maria Mandalari, and Andrew Losty.",
    image: "images/news/AL-IMC-2026-2b.png",
    link: "https://conferences.sigcomm.org/imc/2026/",
    imagePosition: 'center 10%'
  },

  {
    date: "September 2026 - Fieldwork in Cairo, Egypt",
    description: "PhD Student Ammara Yasin began fieldwork in Cairo for her Mozilla Foundation Early Career Fellowship, working with the American University in Cairo (AUC). The fieldwork covers internet measurement and national digital sovereignty, and pilots her methodology for identifying the apps and IoT devices that civil society relies on and that carry the highest risk to digital sovereignty.",
    image: "images/news/AUC.jpg",
    link: "TODO",
    imagePosition: 'center 10%'
  },


  {
    date: "14 September 2026 - EU & Japan Cyber Resilience Act and JC-STAR Mapping: Preliminary Results presentation)",
    description: "Ammara Yasin and Andrew Losty presented their preliminary results to the EU & Japan working group that is developing a mapping between the Cyber Resilience Act and JC-STAR. Ammara Yasin presented findings on Cyber Resilience Act (CRA) assessment mechanisms, national implementation strategies, and comparison with Japan’s JC-STAR scheme. Her work examined how CRA assessments are governed, how approaches may differ across EU Member States. Andrew Losty presented progress mapping JC-STAR ★3 Equipment requirements against ETSI EN 304 627. The mapping covers 47 requirements, categorised as Full Compliance, Partial Compliance, or No Matching Controls. Examples included resistance to brute-force attacks, algorithms for SSH authentication, and enabling services.",
    image: "images/news/jc-star-logo.jpg",
    link: "https://www.ipa.go.jp/en/security/jc-star/index.html",
    imagePosition: 'center 10%'
  },

  {
    date: "2 July 2026 - Coseners 2025 (Next Generation Networking and Multi-Service Networks Workshop)",
    description: "Andrew Losty presented his research detailing developments in the Matter Protocol, and presents the latest research in the Standard’s Security and Privacy at the The 38th Multi-Service Networks workshop(MSN 2026) This annual workshop brings together leading researchers and practitioners to explore cutting-edge developments across networking and communications.  Attending provided valuable opportunities to engage with the wider research community and exchange insights on emerging network technologies.",
    image: "images/news/C2026-3.png",
    link: "https://coseners.qmul.ac.uk/coseners-2026/",
    imagePosition: 'center 10%'
  },
  {
    date: "2 July 2026 - CYBERMED (Trust2Wear) Phase 2 Recommended for UCL Innovation Funding",
    description: "We are pleased to share that CYBERMED (Trust2Wear): Dual-Communication Security for Wearable Medical Devices Using Intra-Body Communication – Phase 2 has been recommended for funding through UCL Innovation & Enterprise’s Knowledge Exchange and Innovation funding scheme. This was a highly competitive funding round, with 108 applications received and only a limited number of projects recommended for support. The project, led by Dr Anna Maria Mandalari with Dr Francesca Boem, Dr Aurelio Loris Canino and Mohammad Alhussan, will support the next stage of CYBERMED (Trust2Wear) development, exploring dual-communication approaches to improve the reliability and security of wearable medical devices using intra-body communication.",
    image: "images/news/UCLI&E2.png",
    link: "https://trust2wear.com/",
    imagePosition: 'center 10%'
  },
  {
    date: "10 April 2026 – ICURe Discover Programme – Innovate UK / The Helix Way",
    description: "Mohammad Alhussan has secured a place on the ICURe Discover Programme, delivered by The Helix Way. The place is funded by Innovate UK and includes up to £2,500 for market discovery activity. The programme supports early-stage research commercialisation through guided customer discovery, training, and venture development activities. Participation in ICURe Discover represents an important milestone in exploring the commercial potential and real-world impact of research emerging from the SafeNetIoT Lab.",
    image: "images/news/1727058_cover.jpg",
    link: "https://www.ucl.ac.uk/iccs/news/2026/apr/phd-student-secures-icure-discover-grant-innovate-uk",
  },

  {
    date: "9 April 2026 – Internet Society Early Career Fellow",
    description: "Ammara Yasin has been selected as a Fellow on the Internet Society's Early Career Fellowship: a competitive, six-month programme that brings together a global cohort of 15 professionals working at the intersection of Internet technology, policy, and governance. The fellowship, delivered in partnership with the Oxford Internet Institute and American University, provides access to world-class experts and develops skills in leadership, advocacy, and Internet governance. Ammara's  participation reflects a commitment to bridging the gap between Internet engineering and policy, and to championing an open, globally connected, secure, and trustworthy Internet .",
    image: "images/news/internet-society-logo-bg.jpg",
    link: "https://iuk-business-connect.org.uk/opportunities/icure-discover/",
  },


  {
    date: "14-20 March 2026 - Internet Engineering Task Force - Shenzhen, China",
    description: "PhD candidates Yuanyuan Zhou and Andrew Losty have received full support from the Department for Science, Innovation and Technology (DSIT) to participate in the 125th meeting of the Internet Engineering Task Force (IETF). This opportunity is funded through a DSIT grant awarded to the University of Glasgow under the project Enhancing UK Engagement with Internet Standardisation. At the meeting, they will take part in technical discussions and collaborative activities supporting the advancement and adoption of networking standards.",
    image: "images/news/ietf-shenzhen.jpg",
    link: "https://www.ietf.org/meeting/125/",
  },


  {
    date: "23–27 Feb 2026 - SDIoTSEC (Paper) NDSS (Poster) – San Diego",
    description: "PhD candidate Andrew Losty attended the Network and Distributed System Security Symposium (NDSS) in San Diego, February 23–27. His paper, “An Analysis of Matter IoT Security Against International Standards and Regulatory Framework,” co-authored with Anna Maria Mandalari, was accepted to the SDIoTSec Workshop on Security and Privacy in Standardized IoT. A poster on the research was also presented at the main symposium. The work explores how the Matter IoT standard aligns with international security and regulatory requirements, contributing to discussions on IoT security assurance and compliance.",
    image: "images/news/NDSS3.jpg",
    link: "https://www.ndss-symposium.org/ndss-paper/24132",
  },



  {
    date: "13–15 Jan 2026 - CyberASAP Pathfinder Bootcamp – Birmingham",
    description: "Mohammad Alhussan participated in the CyberASAP Pathfinder Bootcamp held in Birmingham from 13–15 January 2026. The bootcamp, delivered by Innovate UK Business Connect, focused on research commercialisation, startup formation, and early-stage venture development. The programme provided practical guidance, expert-led sessions, and valuable opportunities to engage with researchers, founders, and industry stakeholders.",
    image: "images/news/cyberasap-birmingham-jan-2026.PNG",
    link: "https://www.linkedin.com/posts/alhussan_cyberasap-innovateuk-cybersecurity-activity-7417646146736549888-U9d5?utm_source=share&utm_medium=member_desktop&rcm=ACoAAC8VYKMB4FMP61RtSGfL9p4rR__w1xTv9PY",
  },


  {
    date: "5 Dec 2025 -  IO Inspire pitch finale",
    description: "PhD Candidate Mohammad Alhussan presented at UCL's IO Inspire pitch finale on the security of wearable devices, demonstrating the real commercial opportunities facilitated by his research on security deviciencies in BLE-enabled medical devices.  ",
    image: "images/news/mohammadInspirePitch",
    link: "https://www.linkedin.com/posts/ucl-business-ltd_our-io-inspire-pitch-finale-last-week-was-activity-7404508965499322369-h1m8?",
  },


  {
    date: "19 Nov 2025 – IETF Draft 'IoT DNS Security and Privacy Guidelines' Adopted by IOTOPS WG",
    description: "Dr Anna Maria Mandalari and PhD student Andrew Losty along with colleagues Abhishek Kumar Mishra, Jim Mozley, and Mathieu Cunche have had their IETF draft 'IoT DNS Security and Privacy Guidelines' successfully adopted by the IOTOPS Working Group.  This adoption is a key milestone. The draft will now undergo WG review for technical accuracy and consensus, followed by a Last Call, IESG review, and final approval by the RFC Editor before publication as a Best Current Practice (BCP) RFC.PhD.",
    image: "images/news/IETF.png",
    link: "https://datatracker.ietf.org/doc/draft-mishra-iotops-iot-dns-guidelines/",
  },

  {
    date: "20–24 Oct 2024 – RIPE 91 Meeting Bucharest",
    description: "PhD candidate Andrew Losty was selected to be part of the RACI (RIPE Academic Cooperation Initiative) and invited to present his research at the RIPE 91 Meeting in Bucharest, Romania. He delivered two research presentations. (1) Main Plenary Session - Towards Operational and Security Best Practices for DNS in the Internet of Things and (2) IoT Workshop - Beyond the Hype Investigating Matter Standard’s Security and Privacy.",
    image: "images/news/andrew1.png",
    link: "https://ripe91.ripe.net/",
  },

  {
    date: "September to October 2025 - Weizenbaumm Institute Fellowship",
    description:
      "PhD Student Ammara Yasin was awarded a month long fellowship at the Weizenbaum Institut in Berlin; a top research institute for interdisciplinary digitalization research. She worked with Dr Volker Stocker to develop a Layered Taxonomy of Network Shutdown Circumvention Methods, evaluating their efficacy against state-level adversaries with a focus on surveillance-resistance and user privacy. ",
    image: "/images/news/weizenbaum.jpeg",
    link: "https://www.weizenbaum-institut.de/en/portrait/p/ammara-yasin/",
    imagePosition: 'center 10%'
  },

  {
    date: "September 2025 - Recognition by H.H. the Crown Prince of Kuwait in London",
    description:
      "Mohammad Alhussan, PhD candidate at UCL Electronic & Electrical Engineering and member of the SafeNetIoT Lab, was honored to meet His Highness the Crown Prince Sheikh Sabah Khaled Al-Hamad Al-Sabah during a gathering with distinguished Kuwaiti students in London. The occasion also included the Ambassador of Kuwait and the leadership of the Cultural Office. Special appreciation to Dr. Abdullah Al-Meshal (Cultural Counselor & Head of the Cultural Office) and Dr. Hessah Alojayan (Cultural Attaché) for their invitation and excellent organization.",
    image: "/images/news/crown-prince-london.jpeg",
    link: "/news/crown-prince-2025",
    imagePosition: 'center 10%'
  },


  {
    date: "19-25th July 2025 - ANRW Workshop + IETF 123 meeting Madrid",
    description: "PhD student Andrew Losty had the paper Towards Operational and Security Best Practices for DNS in the Internet of Things accepted by the IETF. Co-authored with Anna Maria Mandalari, Abhishek K. Mishra, and Mathieu Cunche, the work was presented as an overview in the ANRW session, followed by a poster presentation. During the IETF workshop, the authors were joined by Jim Mozley (Infoblox) in submitting an IETF draft Best Current Practice, 'IoT DNS Security and Privacy Guidelines'.",
    image: "images/news/ietfposter.png",
    link: "https://www.ietf.org/meeting/123/",
  },

  {
    date: "7th July 2025 - New York Times Reports on Our Research",
    description: "The New York Times cites our paper on smart TVs' security and privacy implications in their article on Internet of Things devices.",
    image: "/images/news/NYT1.png",
    link: "https://www.nytimes.com/wirecutter/reviews/advice-smart-devices-data-tracking/",
  },

  {
    date: "3rd July – 4th July 2025  – Coseners 2025 (Next Generation Networking and Multi-Service Networks Workshop)",
    description: "PhD students Andrew Losty and Yuanyuan Zhou presented their work on “Towards Operational and Security Best Practices for DNS in the Internet of Things” and “TwinGuard: An Adaptive Digital Twin for Real-Time HTTP(S) Intrusion Detection and Threat Intelligence” at Coseners 2025. Yuanyuan was nominated as the runner-up for the conference award.",
    image: "/images/news/Coseners.jpeg",
    link: "https://coseners.net/coseners-2025/",
  },

  {
    date: "June 2025 - HC2P Summer Research Program",
    description: "Ammara Yasin attended the Human Centric Cybersecurity Summer Program in Montreal and Ottowa, Canada, as one of 3 PhD students across all UK institutions to be awarded full funding to attend this trans-disciplinary research residency on human-centric cybersecurity.",
    image: "/images/news/HC2P.jpeg",
    link: "https://www.hc2p.ca/",
  },

  {
    date: "25th May 2025 – ISCAS 2025 Presentation",
    description: "Mohammad Alhussan presented his research paper Hacking Health: Unveiling Vulnerabilities in BLE-Enabled Wearable Sensor Nodes at the IEEE International Symposium on Circuits and Systems (ISCAS 2025) in London, UK.",
    image: "/images/news/ISCAS.jpg",
    link: "/research/ISCAS",
  },

  {
    date: "12-16th May 2025 - RIPE Lisbon ",
    description: "Anna was elected IoT WG Co-Chair at hashtag#RIPE90 in Lisbon, and PhD Student Yuanyuan Zhou gave an incredible presentation on her work TwinGuard.",
    image: "/images/news/RIPE_lisbon.jpg",
    link: "https://www.linkedin.com/posts/anna-maria-mandalari_ripe72-ripe90-raci-activity-7329523295177867264-NxpD?utm_source=share&utm_medium=member_desktop&rcm=ACoAACSOxL4BYpJON8o1d0-60buhEccFmQDuT2M",
  },

  {
    date: "7th April 2025 - NTNU Lab Tour ",
    description: "We hosted students and staff from the Norwegian University of Science and Technology's (NTNU) Cybersecurity program. The group engaged directly with our researchers developing revolutionary adaptive defense frameworks capable of evolving alongside emerging threats.",
    image: "/images/news/NTNUVisit.jpg",
    link: "",
  },

  {
    date: "15-16th March 2025 - RIPE NCC DNS Hackathon ",
    description: "PhD Student Andrew visited Stockholm for RIPE's DNS Hackathon. He formed a team made and developed code to investigate the IoT traffic captures. They uncovered critical DNS-related security vulnerabilities in IoT devices, discovering the highly fingerprintable nature of the traffic",
    image: "/images/news/RIPENCC.png",
    link: "https://labs.ripe.net/author/becha/join-the-dns-hackathon-2025/",
  },

  {
    date: "6th February 2025 - BBC's Blue Room Visit",
    description: "We recieved an invitation to visit the BBC's 'Blue Room' - the consumer technology research and demo lab from BBC Research & Development. We discussed our work on Smart TVs as well as our Matter Device study and the security of medical devices",
    image: "/images/news/BBCVisit.jpg",
    link: "https://www.bbc.com/blueroom",
  },

  {
    date: "31st January 2025 - Visiting Speaker Michele Chiappalone",
    description: "We were thrilled to welcome Michele Chiappalone from Google to our Security and Privacy course at UCL Electronic and Electrical Engineering! With deep expertise in cloud, Michele shared insights into the latest challenges, best practices, and innovations in cloud environments. This is a fantastic opportunity for our students to gain real-world knowledge from an industry leader at the forefront.",
    image: "/images/news/googleTalk.jpg",
    link: "https://www.linkedin.com/posts/anna-maria-mandalari_cloudsecurity-cybersecurity-privacy-activity-7291073049213190144-tmhV?utm_source=share&utm_medium=member_desktop",
  },

  {
    date: "8th January 2025 -  London Networks & Systems Symposium",
    description: "Prof. Anna Mandalari gave a talk at Imperial College London's London Networks & Systems Symposium, titled 'Towards IoT Privacy and Security Verification'.",
    image: "/images/news/imperialSymposium.jpeg",
    link: "https://ix.imperial.ac.uk/event/london-networks-systems-symposium/",
  },

  {
    date: "10th -13th December 2024: The 21st International Conference on Embedded Wireless Systems and Networks (EWSN 2024)",
    description: "Prof. Anna Mandalari and PhD Students Mohammad Alhussan and Andrew Losty attended the 21st International Conference on Embedded Wireless Systems and Networks (EWSN 2024). Muhammad won the Best Demo Award for research on the potential vulnerabilities in wearable medical devices.",
    image: "/images/news/bestDemo.jpeg",
    link: "https://www.ucl.ac.uk/electronic-electrical-engineering/news/2024/dec/phd-student-wins-best-demonstration-award-ewsn-2024",
  },

  {
    date: "26th November 2024: Connected Ecosystems: Security and Resilience in IoT",
    description: "Prof. Anna Mandalari hosted a panel bringing together cybersecurity experts, industry leaders, and policymakers to explore emerging regulations, best practices, and innovative approaches to safeguarding IoT.",
    image: "/images/news/august-2023.jpg",
    link: "https://www.digicatapult.org.uk/apply/events/connected-ecosystems-security-and-resilience-in-iot/#:~:text=This%20event%20brings%20together%20cybersecurity,security%20standardisation%20and%20implementation%20strategies.",
  },

];

function NewsGallery({ photos, title }) {
  const dialog = React.useRef(null);
  const [index, setIndex] = React.useState(0);
  const photo = photos[index];
  const step = (delta) => setIndex((i) => (i + delta + photos.length) % photos.length);

  return (
    <>
      <button
        type="button"
        className="position-relative border-0 p-0 bg-transparent card-img-top"
        aria-label={`View ${photos.length} photos from ${title}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        <img className="card-img-top" src={photos[0].src} alt={photos[0].alt} />
        <span className="badge bg-primary position-absolute top-0 end-0 m-2">
          View {photos.length} photos
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="border-0 rounded shadow p-3"
        style={{ width: 'min(92vw, 900px)' }}
        onClose={() => setIndex(0)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
      >
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="text-primary fw-bold" aria-live="polite">
            Photo {index + 1} of {photos.length}
          </span>
          <button type="button" className="btn-close" aria-label="Close gallery"
            onClick={() => dialog.current.close()} />
        </div>
        <figure>
          <img key={photo.src} src={photo.src} alt={photo.alt} className="w-100"
            style={{ height: '60vh', objectFit: 'contain' }} />
          <figcaption className="text-center text-primary mt-2" aria-live="polite">
            {photo.alt}
          </figcaption>
        </figure>
        <div className="d-flex justify-content-between">
          <button type="button" className="btn btn-outline-primary" onClick={() => step(-1)}>
            Previous
          </button>
          <button type="button" className="btn btn-outline-primary" onClick={() => step(1)}>
            Next
          </button>
        </div>
      </dialog>
    </>
  );
}

const NewsPage = () => {
  // Sort news by date (newest first) when rendering
  const sortedNews = [...allNews].sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });
  return (
    <Fragment>
      <Header seo={SEO} />
      <Nav
        title={navigation.name}
        links={navigation.links}
      />
      <div className="d-flex flex-column justify-content-between bg-primary min-vh-100">
        <div className="py-5 px-5 container">
          <h1 className="text-secondary fw-bold text-left mb-5">All Activity</h1>

          {/* Updated Description */}
          <div className="row justify-content-center mb-5">
            <div className="col-12 col-md-10 col-lg-8">
              <div className="text-secondary lead text-left">
                The latest updates on our achievements, events, and collaborations.
              </div>
            </div>
          </div>

          {/* News Cards */}
          <div className="row">
            {sortedNews.map((item, index) => (
              <div key={index} className="col-md-6 col-lg-4 mb-4">
                <div className="card h-100">
                  {item.photos ? (
                    <NewsGallery photos={item.photos} title={item.date} />
                  ) : (
                    <img
                      src={item.image}
                      alt={`News from ${item.date}`}
                      className="card-img-top"
                      style={{
                        height: '200px',
                        objectFit: 'cover',
                        objectPosition: item.imagePosition || 'center'
                      }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title text-primary">{item.date}</h5>
                    <p className="card-text text-primary">{item.description}</p>
                    <a href={item.link} className="btn btn-outline-primary">
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </Fragment>
  );
};

export default NewsPage;
