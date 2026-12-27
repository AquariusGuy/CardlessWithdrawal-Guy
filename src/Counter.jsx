import { useState } from "react"

function Counter() {

    // ประกาศตัวแปร state
    let [count, setCount] = useState(0);

    // const handleIncrease = () => {
    //     setCount(count + 1)
    //     console.log(count)
    // }
    // const handleIncrease5 = () => {
    //     setCount(count + 5)
    //     console.log(count)
    // }
    // const handleIncrease10 = () => {
    //     setCount(count + 10)
    //     console.log(count)
    // }
    // const handleDecrease = () => {
    //     setCount(count - 1)
    //     console.log(count)
    // }
    // const handleDecrease5 = () => {
    //     setCount(count - 5)
    //     console.log(count)
    // }
    // const handleDecrease10 = () => {
    //     setCount(count - 10)
    //     console.log(count)
    // }

    const increase = (number) => setCount(count + number)
    const decrease = (number) => setCount(count - number)


    return (
        <div>
            <h1 className="text-6xl text-center">{count}</h1>

            {/* <button onClick={handleIncrease} className="bg-blue-700 text-white px-4 py-2" >
                +1
            </button> */}

            <div className="text-center mt-5">
                <button onClick={() => increase(1)} className="bg-blue-700 text-white px-4 py-2" >
                    +1
                </button>

                <button onClick={() => increase(5)} className="bg-blue-800 text-white px-4 py-2" >
                    +5
                </button>

                <button onClick={() => increase(10)} className="bg-blue-900 text-white px-4 py-2" >
                    +10
                </button>

                <div className="mt-5">
                    <button onClick={() => decrease(1)} className="bg-red-700 text-white px-4 py-2" >
                        -1
                    </button>

                    <button onClick={() => decrease(5)} className="bg-rose-700 text-white px-4 py-2" >
                        -5
                    </button>

                    <button onClick={() => decrease(10)} className="bg-pink-700 text-white px-4 py-2" >
                        -10
                    </button>
                </div>

            </div>

        </ div>
    )
}

export default Counter