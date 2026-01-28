import React, { Component } from 'react'
import CourseCard from './CourseCard';

export default class App extends Component {
  constructor(){
    super();
    this.state={courses:[
      {name:"Data Structures",duration:"40hrs",price:"Rs.100",img:"1.png"},
      {name:"Java Programming",duration:"20hrs",price:"Rs.80",img:"2.png"},
      {name:"React JS",duration:"30hrs",price:"Rs.120",img:"3.js"},
      {name:" Machine Learning",duration:"50hrs",price:"Rs.150",img:"4.jpg"},

    ]};
  }
  
      render() {
        const{courses}=this.state;
    return (
      <div>
        <div className='app'>
          <div className='header'>Course Catalog-2500080272-Ankita Kumari </div>
          <div className='section'>
            {courses.map((data)=>(
              <CourseCard data={data}/>

            ))}
          </div>
          <div className='footer'>Copyright@2026.All rights reserved-Ankita Kumari-KL University</div>
        </div>
      </div>
    )
  }
}
    
  
