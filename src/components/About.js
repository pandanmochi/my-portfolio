import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-pastel-rose text-dark-blue font-bold lg:px-52"
    >
      <h1 className="text-5xl mb-10 text-center">About me</h1>
      <div className="lg:flex text-justify justify-between">
        <article className="lg:w-5/12 px-10 lg:px-0 pb-10 lg:pb-0">
          <h2 className="text-4xl my-9 text-center lg:text-justify">Student</h2>
          <div className="mb-8 xl:h-80">
            <p className="mb-5">
              I am studying International Media and Computer Science (M) at the
              University of Applied Sciences - HTW Berlin. I graduated from the
              same Bachelor's course in 2023.
            </p>
            <p className="mb-5">
              The study program gave me insights into areas of Visual Computing,
              Web-, App- and Game Development while offering offered a high
              exposure to practical projects.
            </p>
            <p>
              I got the opportunity to work on several team projects with
              clients, refining my experience in the field of web development.
              My studies taught me the flexibility to adapt to new technologies
              and frameworks, having worked on applications involving Python,
              React, Vue, Unity, and more.
            </p>
          </div>
          <div>
            <img className="w-2/5 mb-8 mx-auto" src="working.png" />
            <p className="text-center">I don't really like online lesson</p>
          </div>
        </article>
        <article className="lg:w-5/12 px-10 lg:px-0">
          <h2 className="text-4xl my-9 text-center lg:text-justify">Work</h2>
          <div className="mb-8 xl:h-80">
            <p className="mb-5">
              During my studies and career, I have gained experience with
              fundamental technologies such as Git, CI/CD and Containerization.
              Having engaged in several projects utilizing agile methodologies,
              I have developed a understanding of Scrum and the collaborative
              aspects of development inside a team.
            </p>
            <p className="mb-5">
              During my internship at a Mobile Fintech company, I worked with
              React Native to help maintain the Design System of their mobile
              application.
            </p>
            <p>
              As a master student I started working at an automotive service
              provider to create web-based database applications with React and
              TypeScript.
            </p>
          </div>
          <div>
            <img className="w-2/5 mb-8 mx-auto" src="working_2.png" />
            <p className="text-center">Remote work is fine though</p>
          </div>
        </article>
      </div>
    </section>
  );
}
