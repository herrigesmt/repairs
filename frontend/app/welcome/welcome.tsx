import { Form } from "react-router"
import { useState } from "react"
import { Ring } from "../form-comp/rings/ring"

export function Welcome() {

 
  const [itemType, setItemType] = useState('none')
  const [formContent, setFormContent] = useState()

  const handleChange = (jewelryType: string) => {
    setItemType(jewelryType)
  }

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col border items-center gap-9">
          <div className="w-[500px] max-w-[100vw] p-4">
            <h1 className="text-2xl">
              Repairs
            </h1>
          </div>
        </header>
        <div className="max-w-[300px] w-full space-y-6 px-4">
          <nav className="rounded-3xl border-gray-200 p-6 dark:border-gray-700 space-y-4">
            <p className="leading-6 text-gray-700 text-center">
              <Form  action="/events" method="post">
                <label>
                  <select className="border" onChange={e => setItemType(e.target.value)}>
                    <option value="">--Select--</option>
                    <option value="ring">Ring</option>
                    <option value="chain-pendant-necklace">Chain, Pendant, or Necklace</option>
                    <option value="watch">Watch</option>
                    <option value="bracelet">Bracelet</option>
                  </select>
                </label>
              </Form>
              {(() => {
                switch (itemType) {
                  case 'ring':
                    return <Ring />
                  case 'chain-pendant-necklace':
                    return <>Chain, Pendant, Necklace</>
                  case 'watch':
                    return <>Watch</>
                  case 'bracelet':
                    return <>Bracelet</>
                  default:
                    return null
                }
              })()}
            </p>
          </nav>
        </div>
      </div>
    </main>
  );
}

