type GreetingProps = {
  name: string;
  role?: string
};

export default function Greeting({name,role="Guest"}: GreetingProps){
  return(
    <div>
      <h2>Hello {name} 👏</h2>
      {role && <p>Role: {role}</p>}
    </div>
  );
}


