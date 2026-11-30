import { Component } from "react";

class Image extends Component {
    render(){
        return(
            <div className="image-card">
                <img src={this.props.src} alt={this.props.description} />
               <p>{this.props.description}</p> 
            </div>
        )
    }
}

export default Image