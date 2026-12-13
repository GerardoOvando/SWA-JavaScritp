export default function clock(btnClock){
    const d = document;

    d.addEventListener("click", (e) => {
        if(e.target.matches(btnClock)){
            console.log("inicio")
            const $articleClock = d.getElementById("clock"),
                $clock = d.createElement("h3");

            $clock.setAttribute("id", "display-clock");

            $articleClock.insertBefore($clock, $articleClock.children[1]);

            setInterval(()=>{
                let time = (new Date(Date.now()));
                $clock.textContent = time.toLocaleTimeString("es-MX")
            }, 1000);

        }else{
            console.log("no")
        }
    })
}

