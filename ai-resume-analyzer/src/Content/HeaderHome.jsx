import './HeaderHome.css'
export function HeaderHome(){
    return (
       <div className="HeadBox">
          <h1>Resume Scanner</h1>
          <div className="NavBox">
            <ul><li><a href="#"/>Home</li></ul>
            <ul><li><a href="#"/>Result</li></ul>
            <ul><li><a href="#"/>About Us</li></ul>
          </div>
       </div>
    )
}