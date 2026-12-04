import mailIcon from '/src/images/mail.png';
import linkedinIcon from '/src/images/linkedin.png';

export default function Buttons() {
    return (
        <div>
            <br />
            <a 
                href="mailto:musabsagrialt@gmail.com"
                className="buttons"
                target="_blank"
                rel="noopener noreferrer"
            >
                <img src={mailIcon} className="button-icon" alt="" />
                <span>Email</span>
            </a>

            <a
                href="https://linkedin.com/in/musab-sagri"
                className="buttons"
                id="linkedin-button"
                target="_blank"
            >
                <img src={linkedinIcon} className="button-icon" alt="" />
                <span>LinkedIn</span>
            </a>
        </div>
    )
}