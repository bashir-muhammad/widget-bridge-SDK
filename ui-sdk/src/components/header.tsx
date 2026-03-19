import logo from "../media/logo/logo.png";
const Header = () => {
  return (
    <div className="flex items-center gap-2 md:gap-3 py-2.5 md:py-4">
      <img
        src={logo ?? "./logo-DqCOSL9H.png"}
        alt="logo"
        className="w-auto h-[46px] md:w-auto md:h-[72px]"
      />
      <h2 className="text-xs md:text-xl font-bold">WidgetBridge SDK</h2>
    </div>
  );
};

export default Header;
