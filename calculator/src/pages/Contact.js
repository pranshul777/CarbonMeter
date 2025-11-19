import CKCLogo from "../images/ckclogo.png";
import Card from '@mui/joy/Card';
import { motion } from 'framer-motion';
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Contact = () => {
    return (  
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}  className="contactUs">
            <h1 style={{width:'100%',textAlign:'center'}}><b>CONNECT WITH US</b></h1>
            <Card sx={{ width: 400, maxWidth:'100%' }}>
                <img style={{borderRadius:"100%"}}src={CKCLogo} alt="ashish-garg"></img>
                <h2 style={{textAlign:"center"}}>CodeMetre, LNCT Bhopal</h2>
                <div className="links">
                    <a className="link" href="https://github.com/pranshul777/CarbonMetre"><FontAwesomeIcon icon={faGithub} /></a>
                    <a className="link" href="https://www.linkedin.com/in/pranshul-rajvaidya/"><FontAwesomeIcon icon={faLinkedin} /></a>
                </div>
            </Card>

        </motion.div>
    );
}
 
export default Contact;