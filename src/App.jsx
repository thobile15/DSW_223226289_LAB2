import { useState } from 'react'
import ProfileCard from './ProfileCard';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <ProfileCard 
        name="Thobile Maphanga" 
        title="Frontend Developer Intern" 
        image="https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        bio="Loves to code and React" 
      />
      <ProfileCard 
        name="Alex Smith" 
        title="Backend Developer Intern" 
        image="https://tse4.mm.bing.net/th/id/OIP.5aJNbFNDS-tFPZcsipIeuQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" 
        bio="Passionate about APIs, and providing efficient code to ensure your data is saved!" 
      />
    </div>
  );
}

export default App;
