type Members = {
    name: string;
    age: number;
}



export default function DisplayAge({name, age}: Members) {
    return(
        <div>
            <h2>{name}</h2>
            <h3>{age}</h3>
        </div>
    );
}
