
import React from "react";
import {
  LayoutDashboard,
  UserRound,
  Code2,
  FolderKanban,
  BriefcaseBusiness,
  Award,
  Mail,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard, id: "home" },
  { name: "About Me", icon: UserRound, id: "about" },
  { name: "Skills", icon: Code2, id: "skills" },
  { name: "Projects", icon: FolderKanban, id: "projects" },
  { name: "Experience", icon: BriefcaseBusiness, id: "experience" },
  { name: "Certificates", icon: Award, id: "certifications" },
  { name: "Contact", icon: Mail, id: "contact" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">M</div>
        <div>
          <h2>MADHAVI.OS</h2>
          <span>PERSONAL DATA CENTER</span>
        </div>
      </div>

      <div className="sidebar-status">
        <span className="online-dot" />
        SYSTEM ONLINE
      </div>

      <p className="sidebar-label">MAIN MENU</p>

      <nav className="sidebar-nav">
        {navigation.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={index === 0 ? "sidebar-link active" : "sidebar-link"}
            >
              <Icon size={18} />
              <span>{item.name}</span>
              <small>0{index + 1}</small>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-avatar">MP</div>
        <div>
          <h4>Madhavi Pawar</h4>
          <p>Aspiring Data Analyst</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
