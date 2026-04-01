// Presentation configuration
const PRESENTATION_CONFIG = {
    title: "Presentation Title",

    // Section definitions
    sections: [
        {
            id: "intro",
            file: "sections/01-intro.html",
            navLabel: "Intro",
            startSlide: 0
        },
        {
            id: "content",
            file: "sections/02-content.html",
            navLabel: "Main Content",
            startSlide: 0  // auto-calculated
        },
        {
            id: "closing",
            file: "sections/03-closing.html",
            navLabel: "Closing",
            startSlide: 0  // auto-calculated
        }
    ],

    totalSlides: 0  // auto-calculated
};
