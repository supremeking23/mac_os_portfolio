import WindowControls from "#components/WindowControls";
import WindowWrapper from "#hoc/WindowWrapper";
import { socials } from "#constants";
import { assetUrl } from "#utils/assets";

const Contact = () => (
    <>
        <div id="window-header">
            <WindowControls target="contact" />
            <h2>Contact Me</h2>
        </div>

        <div className="p-5 space-y-5">
            <img
                src={assetUrl("/images/profile-placeholder.jpg")}
                alt="Profile placeholder"
                className="w-20 rounded-full"
            />
            <h3>Let's connect</h3>
            <p>
                I'm Ivan, and I'm always open to discussing web development,
                interesting projects, and new opportunities.
            </p>

            <ul>
                {socials.map(({ id, bg, link, icon, text }) => (
                    <li key={id} style={{ backgroundColor: bg }}>
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={text}
                        >
                            <img
                                src={icon}
                                alt={text}
                                className="size-5"
                            />
                            <p>{text}</p>
                        </a>
                    </li>
                ))}
            </ul>

            <p>
                Email:{" "}
                <a
                    href="mailto:icjfuncion@gmail.com"
                    className="underline"
                >
                    icjfuncion@gmail.com
                </a>
            </p>
        </div>
    </>
);

const ContactWindow = WindowWrapper(Contact, "contact");
export default ContactWindow;
