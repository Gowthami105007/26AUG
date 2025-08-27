import React from 'react'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; 
import { faLinkedin, faGithub, faGitlab, faFacebook } from 
'@fortawesome/free-brands-svg-icons'; 
const SocialLinks = () => { 
return ( 
<div style={{ marginTop: '20px' }}> 
<a 
href="https://www.linkedin.com" 
target="_blank" 
rel="noopener noreferrer" 
style={{ margin: '0 10px' }} 
> 
<FontAwesomeIcon icon={faLinkedin} size="2x" /> 
</a> 
<a 
href="https://github.com" 
target="_blank" 
rel="noopener noreferrer" 
style={{ margin: '0 10px' }} 
> 
<FontAwesomeIcon icon={faGithub} size="2x" /> 
</a> 
<a 
href="https://gitlab.com" 
target="_blank" 
rel="noopener noreferrer" 
style={{ margin: '0 10px' }} 
> 
<FontAwesomeIcon icon={faGitlab} size="2x" /> 
</a> 
<a 
href="https://www.facebook.com" 
target="_blank" 
rel="noopener noreferrer" 
style={{ margin: '0 10px' }} 
> 
<FontAwesomeIcon icon={faFacebook} size="2x" /> 
</a> 
</div> 
); 
}; 
export default SocialLinks;