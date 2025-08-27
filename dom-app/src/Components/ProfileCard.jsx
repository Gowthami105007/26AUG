import React from 'react'; 
import Bio from './Bio'; 
import SocialLinks from './SocialLinks'; 
const ProfileCard = () => { 
return ( 
<div style={{ border: '1px solid #ccc', padding: '20px', 
borderRadius: '8px' }}> 
<h2>Profile Card</h2> 
<Bio /> 
<SocialLinks /> 
</div> 
); 
}; 
export default ProfileCard;