import { Fragment } from "react"
import { HeaderHome } from "./HeaderHome"
import './Content.css'
export function Content(){
    return (
        <Fragment>
            <div><HeaderHome/></div>
            <div className="MainContent">
                <div className="Content1">
                   <label htmlFor="">Select Job Role</label>
                   <select name="" id="">
                    <option value="">Backend Developer</option>
                    <option value="">Data Analyst</option>
                    <option value="">Frontend Developer</option>
                    <option value="">Full Stack Developer</option>
                    <option value="">Python Developer</option>
                    <option value="">React Developer</option>
                    <option value="">Software Tester</option>
                    <option value="">UI/UX Designer</option>
                    <option value="">Others</option>
                   </select>
                   <label htmlFor="">Description</label>
                   <textarea name="" id=""></textarea>
                </div>
                <div className="Content2">
                    <div className="Chead">
                      <h1>Drop Your Resume Here</h1>
                    </div> 
                    <input type="file" accept=".pdf,.doc,.docx" />
                </div>
            </div>
        
        </Fragment>

        
    )
}