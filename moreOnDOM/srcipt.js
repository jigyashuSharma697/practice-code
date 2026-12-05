const users = [
  {
    username: "aarav_dev",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
    profession: "Full-Stack Developer",
    description: "Building scalable MERN stack web applications and exploring cloud architecture."
  },
  {
    username: "ananya_ui",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
    profession: "UI/UX Designer",
    description: "Crafting clean, user-centered interfaces and interactive design systems."
  },
  {
    username: "kabir_sec",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
    profession: "Cybersecurity Analyst",
    description: "Specializing in network security, penetration testing, and threat intelligence."
  },
  {
    username: "meera_ai",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500",
    profession: "Machine Learning Engineer",
    description: "Developing computer vision models and generative AI pipelines for real-world apps."
  },
  {
    username: "rohan_ops",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500",
    profession: "DevOps Engineer",
    description: "Automating CI/CD workflows, Docker containers, and high-availability servers."
  },
  {
    username: "ishita_data",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
    profession: "Data Scientist",
    description: "Turning raw datasets into predictive business insights using Python and SQL."
  },
  {
    username: "vikram_app",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500",
    profession: "Mobile App Developer",
    description: "Creating cross-platform iOS and Android apps with React Native and Flutter."
  },
  {
    username: "sanya_pm",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
    profession: "Product Manager",
    description: "Bridging engineering and user needs to ship high-impact digital products."
  },
  {
    username: "dev_blockchain",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
    profession: "Blockchain Developer",
    description: "Writing audited Solidity smart contracts and decentralized Web3 protocols."
  },
  {
    username: "tanya_qa",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500",
    profession: "QA Automation Engineer",
    description: "Ensuring zero-bug releases through end-to-end automated testing suites."
  }
];


var sum = ''


users.forEach((val)=>{
  sum += `<div class="card">
            <img src="${val.image}" alt="">
            <h3>${val.username}</h3>
            <h4>${val.profession}</h4>
            <p>
              ${val.description}
            </p>
        </div>`
})

var main = document.querySelector('main')

main.innerHTML = sum