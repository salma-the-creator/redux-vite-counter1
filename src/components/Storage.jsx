export default function Storage() {
  // Set a localStorege
  localStorage.setItem("local", 'my local');
  const localName = localStorage.getItem("local")
  //localStorage.removeItem("local")

  // Set a sessionStorage
  sessionStorage.setItem("session", 'my session');
  const sessionName = sessionStorage.getItem("session")
  //sessionStorage.removeItem("session")


  return (
    <>
      <p>Local storage : {localName}</p>
      <p>Session storage : {sessionName}</p>
    </>
  )
}
