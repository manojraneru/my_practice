import './App.css';
import { useState } from 'react';

function App() {
  const [state, setState] = useState("admin");
  console.log(state)
  const onSelectValue = (event) => {
    setState(event.target.value);
  };

  const users_list = [
    { name: "Manoj", application_status: "Active" },
    { name: "Yash", application_status: "DeActive" },
    { name: "Bharath", application_status: "Active" },
    { name: "Tharun", application_status: "DeActive" },
    { name: "vamshi", application_status: "Active" }
  ];

  const articles_list = [
    "Getting Started with React",
    "Deep Dive into useEffect",
    "JS Scope and Closure",
    "React + TypeScript Basics",
    "Improving React Performance"
  ];

    let content;

if (state === 'admin') {
  content = (
    <div className='admin-container'>
      <h1 className='users-heading'>Users List</h1>
      <ul className='unorderd-list'>
        {users_list.map((each_user, index) => (
          <li key={index} className='orderd-list'>
            {each_user.name}
            <span className={`${each_user.application_status.toLowerCase() === 'active' ? 'active' : 'inactive'}`}>
              {each_user.application_status}
            </span>
            <div className='button-group'>
              <button className='edit-button'>Edit</button>
              <button className='delete-button'>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


  state === "editor" && (
    content = (
      <div className="editor-container">
        <ul className='unorderd-list'>
          {articles_list.map((each_article) => (
            <li key={each_article} className='orderd-list'>
              {each_article} <button className='edit-button'>Edit</button>
            </li>
          ))}
        </ul>
      </div>
    )
  );

  state === "Viewer" && (
    content = (
      <div className='viewer-container'>
        <h1 className='heading'>
          Hi iam Manoj Kumar
        </h1>
      </div>
    )
  );

  state === "Guest" && (
    content = (
      <div className='Guest-container'>
        <h1>Please Login to Continue</h1>
      </div>
    )
  );

  return (
    <div className="container">
      <select className='input' onChange={onSelectValue}>
        <option value="admin">admin</option>
        <option value="editor">editor</option>
        <option value="Viewer">Viewer</option>
        <option value="Guest">Guest</option>
      </select>
      <div>
        {content}
      </div>
    </div>
  );
}

export default App;