import React from 'react'
import { Card } from 'react-bootstrap'

function UnderConstruction() {
    return (
        <div className='my-2'>
            <Card className='p-3 text-center d-flex justify-content-center' style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}>
                <img src={require('../../assets/images/under_constuction.gif')} style={{ height: 130, width: 180, alignSelf: "center" }} />
                Coming Soon ...
            </Card>
        </div>
    )
}

export default UnderConstruction