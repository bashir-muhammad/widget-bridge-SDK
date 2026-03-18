import Button from "./button";
import { Avatar, AvatarImage, AvatarCaption } from "./avatar";
import contactPersons from "../data/contact-persons.json";
const Footer = () => {
  return (
    <footer className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8 md:gap-7 p-7">
      <h3 className="text-[1.1rem] md:text-[1.4rem] font-semibold mb-2 md:mb-0 text-center md:text-left">
        Contact for your Digital Solution
      </h3>
      <div className="flex items-center gap-8 md:items-start justify-center md:justify-start md:row-span-2">
        {contactPersons.map((person) => (
          <Avatar key={person.name}>
            <AvatarImage src={person.holaspiritMedia} alt={person.name} />
            <AvatarCaption>{person.name}</AvatarCaption>
          </Avatar>
        ))}
      </div>
      <div>
        <Button className="w-full md:w-auto" as="a" href="#">
          Contact Us
        </Button>
      </div>
    </footer>
  );
};

export default Footer;
