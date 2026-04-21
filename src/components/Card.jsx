export default function Card(props){
    return(
        <div className={`p-4 flex flex-col h-[50vh] lg:h-[500px] overflow-hidden items-center transition-all duration-500 ease-in-out ${props.curr!==props.ind ? 
            `opacity-0 scale-95 pointer-events-none absolute z-0 ${props.direction === "down" ? "translate-y-5" : "-translate-y-5"}` : "opacity-100 scale-100 relative translate-y-0 z-10"}`}>
            <div className="flex-1 flex items-center justify-center overflow-hidden mb-8">
                <img src={props.image} className="max-h-full max-w-full object-contain rounded-md"/>
            </div>
        </div>
    )
}