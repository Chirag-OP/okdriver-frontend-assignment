export default function ListEle(props){
    return(
        <li className={`lg:mb-12 lg:pl-4 transition-all list-none duration-300 ease-in-out ${props.curr !== props.ind ? "text-gray-500 scale-95" : "font-bold scale-100 translate-x-2"} 
        ${props.curr !== props.ind ? "hidden lg:flex" : ""}`}>
            <div className='w-full flex lg:flex-row flex-col-reverse'>
                <div className={`rounded-full hidden lg:flex w-8 h-8 items-center justify-center ${props.curr===props.ind ? "text-white bg-black font-bold" : "bg-gray-300"}`}>✓</div>
                <div className={`lg:pl-4 ${props.curr!==props.ind ? "text-gray-500" : "font-medium lg:font-bold"}`}>
                  <h3 className='text-2xl text-center lg:text-left'>{props.header}</h3>
                  <p className="text-center lg:text-left">{props.content}</p>
                </div>
            </div>
        </li>
    )
}