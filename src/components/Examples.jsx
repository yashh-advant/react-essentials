import React, { useState } from 'react'
import { EXAMPLES } from '../data'
import TabButton from './TabButton'
import Section from './Section';
import Tabs from './Tabs';

function Examples() {

    let [selectedTopic, setSelectedTopic] = useState('components');

    function handleSelect(topic) {
        setSelectedTopic(topic)
    }

    return (
        <Section title={'Examples'} id='examples'>
            <Tabs buttons={<>
                <TabButton isSelected={selectedTopic == 'components'} onClick={() => handleSelect('components')}>Components</TabButton>
                <TabButton isSelected={selectedTopic == 'jsx'} onClick={() => handleSelect('jsx')}>Jsx</TabButton>
                <TabButton isSelected={selectedTopic == 'props'} onClick={() => handleSelect('props')}>Props</TabButton>
                <TabButton isSelected={selectedTopic == 'state'} onClick={() => handleSelect('state')}>State</TabButton>
            </>}>

                <div id='tab-content'>
                    {selectedTopic ? <><h3>{EXAMPLES[selectedTopic]?.title}</h3>
                        <p>{EXAMPLES[selectedTopic]?.description}</p>
                        <pre>
                            <code>
                                {EXAMPLES[selectedTopic]?.code}
                            </code>
                        </pre></> : <p>Please select topic</p>}
                </div>
            </Tabs>
        </Section>
    )
}

export default Examples