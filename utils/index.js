// Images live in public/images (served as /images/*)
export const heroImg = "/images/hero.jpeg";

// Google Drive file links converted to direct-download URLs.
// NOTE: For large files, Drive may show a virus-scan confirmation page which can
// prevent <video> streaming. If a video doesn't load, download it into
// public/assets/videos/ with the same filename and use the local path instead.
const gdrive = (id) => `https://drive.google.com/uc?export=download&id=${id}`;

export const heroVideo = gdrive("1EPlNcr3LdK_e5yLtA3-pxFlO08M3A0gk"); // hero.mp4
export const smallHeroVideo = gdrive("1gAP0yfbEzsl7b04ZE2YvjsXFIgaJOEba"); // smallHero.mp4
export const highlightFirstVideo = gdrive("170ri9Qdrbxd64aslnJNIRk7ukmtQ92Or"); // highlight-first.mp4
export const highlightSecondVideo = gdrive("15AKP3Y0PectxjyzzJYoJ4FVEwW-tpCrg"); // hightlight-third.mp4
export const highlightThirdVideo = gdrive("1iTFp1cTxfOeuxRRGKZBwG3zVsppRSSSW"); // hightlight-sec.mp4
export const highlightFourthVideo = gdrive("1pDXDs1YnlPGTNNqNFRRYa3KyF6TApFSp"); // hightlight-fourth.mp4
export const exploreVideo = gdrive("1Obvhy-lZCuwb5jjsK6o5tz4qu_7SEYfY"); // explore.mp4
export const frameVideo = gdrive("1Sfx-L1HAHB29R_aZtM5S5qD3_l6KcJmn"); // frame.mp4

export const appleImg = "/images/apple.svg";
export const searchImg = "/images/search.svg";
export const bagImg = "/images/bag.svg";
export const watchImg = "/images/watch.svg";
export const rightImg = "/images/right.svg";
export const replayImg = "/images/replay.svg";
export const playImg = "/images/play.svg";
export const pauseImg = "/images/pause.svg";

export const yellowImg = "/images/yellow.jpg";
export const blueImg = "/images/blue.jpg";
export const whiteImg = "/images/white.jpg";
export const blackImg = "/images/black.jpg";
export const explore1Img = "/images/explore1.jpg";
export const explore2Img = "/images/explore2.jpg";
export const chipImg = "/images/chip.jpeg";
export const frameImg = "/images/frame.png";
