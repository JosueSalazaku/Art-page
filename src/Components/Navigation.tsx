import "../styles/global.css";

export default function Navigation() {
  return (
    <div className="flex items-center justify-between h-16 text-sm sm:text-base md:text-lg lg:text-xl">
      <h1 className="text-base font-medium sm:text-lg md:text-xl lg:text-2xl">
        <a href="/">Josué Salazaku</a>
      </h1>
      <ul className="flex items-center justify-center space-x-2 sm:space-x-3 md:space-x-4">
        <li className="font-normal transition-all duration-200 hover:font-bold">
          <a href="/art">Art</a>
        </li>
        <li className="font-normal transition-all duration-200 hover:font-bold">
          <a href="/bio">Bio</a>
        </li>
        <li className="font-normal transition-all duration-200 hover:font-bold">
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </div>
  );
}