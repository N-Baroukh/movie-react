import ButtonFav from "./ButtonFav.jsx";

export default function Card({ caracter, children,path,title,release_date }) {
    return (
        <div className='w-[500px] border-2 p-2'>
            <img src={`./src/assets/img/${path}`} alt={caracter} />
            <h3>{title}</h3>
            <ButtonFav/>
            <p>{release_date}</p>
            {children}
        </div>
    );
}

