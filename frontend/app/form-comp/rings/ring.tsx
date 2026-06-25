import { useState } from "react"
import { Form } from "react-router"
import { Sizing } from "./services/sizing"

export function Ring() {

    const [serviceType, setServiceType] = useState('none')
    const [formState, setFormState] = useState({ text: "", date: "" })
    // console.log('state', formState)

    function handleChange(e) {
        let value = e.target.value
        let type = e.target.type
        console.log('value', value)
        console.log('type', type)
        setFormState({ ...formState, [`${type}`]: value, })
    }

    return (
        // <Form onChange={handleChange}>
        //     <label><input type="text"/></label>
        //     <label><input type="date"/></label>
        // </Form>
        <>
            <label>
                <select className="border" onChange={e => setServiceType(e.target.value)}>
                    <option value="">--Select--</option>
                    <option value="sizing">Sizing</option>
                    <option value="repair">Repair</option>
                    <option value="mod-cust">Modification/Customization</option>
                </select>
            </label>
            {(() => {
                switch (serviceType) {
                    case 'sizing':
                        return <Sizing />
                    case 'repair':
                        return <>Repair</>
                    case 'mod-cust':
                        return <>Modification/Customization</>
                    default:
                        return null
                }
            })()}
        </>
    )
}