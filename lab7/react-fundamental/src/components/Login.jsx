const Login = () => {
    const[username , setUsername] = useState('');
    const[password , setPassword] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(username, password);
        // Handle login logic here
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
        <input type="text"
         name="username"
        placeholder="username"
        onChange={(e)=>setUsername(e.target.value)} />

        <input type="password"
        name="password"  
        placeholder="password" 
        onChange={(e)=>setPassword(e.target.value)} />
        
        <button type="submit">Login</button>
     </form>
    </div>
  );
}; 
export default Login;  
