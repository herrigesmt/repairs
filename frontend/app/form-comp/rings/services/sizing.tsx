import { useState } from "react"
import { Form } from "react-router"

export function Sizing() {

    const [material, setMaterial] = useState('')
    const [serviceType, setServiceType] = useState('none')
    // const [formState, setFormState] = useState({ text: "", date: "" })
    // console.log('state', formState)

    // function handleChange(e) {
    //     let value = e.target.value
    //     let type = e.target.type
    //     console.log('value', value)
    //     console.log('type', type)
    //     setFormState({ ...formState, [`${type}`]: value, })
    // }

    return (
        <>
        <div className="flex flex-col">

            <label for="material">What material is your ring made of?</label>
            <select className="border" onChange={e => setMaterial(e.target.value)}>
                <option value="">--select--</option>
                <option value="gold">gold</option>
                <option value="platinum">platinum</option>
                <option value="palladium">palladium</option>
                <option value="silver">silver</option>
                <option value="unknown">don't know</option>
            </select>
            {(() => {
                switch (material) {
                    case 'gold':
                        return <>
                            <div className="flex flex-col">

                                <label className="text-2x1">What color/tone is your gold ring?</label>
                                <select className="border">
                                    <option>Yellow gold</option>
                                    <option>White gold</option>
                                    <option>Rose gold</option>
                                    <option>Don't Know</option>
                                </select>
                                <label>What is the purity (karet) of your ring?</label>
                                <select className="border">
                                    <option>10k</option>
                                    <option>14k</option>
                                    <option>18k</option>
                                    <option>22k</option>
                                    <option>other</option>
                                    <option>don't know</option>
                                </select>
                            </div>
                        </>
                        break;
                        case 'repair':
                            return <>Repair</>
                            case 'mod-cust':
                                return <>Modification/Customization</>
                                default:
                                    return null
                }
            })()}
            </div>
        </>
    )
}