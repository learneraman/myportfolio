import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img src="/images/blog_management_system.png" alt="Blog Management System" />
            </div>
            <div className="text-content">
              <h2>
                <a href="https://blog-management-system-six.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                  Blog Management System
                </a>
                <span className="text-sm text-white-50 ml-2">| Node.js, Express.js, MongoDB</span>
              </h2>
              <p className="text-white-50 md:text-xl">
                A backend-heavy content management system with full CRUD operations, RESTful APIs, secure JWT authentication, 
                Bcrypt password hashing, Mongoose schema validation, and slug-based URL routing for SEO.
              </p>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={libraryRef}>
              <div className="image-wrapper bg-[#FFEFDB]">
                <img
                  src="/images/url-shortner.png"
                  alt="URL Shortener Service"
                />
              </div>
              <h2>
                <a href="https://url-shortener-qavy.onrender.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                  URL Shortener Service
                </a>
                <span className="text-sm text-white-50 ml-2">| Node.js, Express.js, MongoDB</span>
              </h2>
            </div>

            <div className="project" ref={ycDirectoryRef}>
              <div className="image-wrapper bg-[#FFE7EB]">
                <img src="/images/Dev_detective.png" alt="Dev Detective" />
              </div>
              <h2>
                <a href="https://github.com/learneraman/DevDetectiveProject" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                  Dev Detective (GitHub Profiler)
                </a>
                <span className="text-sm text-white-50 ml-2">| React.js, Tailwind CSS, GitHub API</span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
