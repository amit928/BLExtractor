import { Dialog, DialogActions, DialogContent, DialogTitle, Paper, Switch, TextField, Tooltip } from '@mui/material'
import MDBox from 'components/MDBox'
import MDButton from 'components/MDButton'
import MDTypography from 'components/MDTypography'
import { useMaterialUIController } from 'context'
import { listItems } from 'lib/Constants'
import { custom_validator } from 'lib/Utils'
import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createFile, createFileTag, createStandardFileProfile, updateFile, updateStandardFileProfile } from '../action'
import { setNotification } from 'redux/reducer'
import { NOTIFICATION_COLOUR } from 'lib/Constants'
import MDSelect from 'components/MDSelect'
import { isJSON } from 'lib/Utils'
import CloseIcon from '@mui/icons-material/Close';
import { RELEASE_NUM } from 'lib/Constants'
import { CONTROLLING_AGENCY } from 'lib/Constants'

export default function CreateStandardFileProfile({ open, handleClose, onCreate, type, currentFile }) {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [controller] = useMaterialUIController();
    const { sidenavColor } = controller;

    const accessToken = useSelector(store => store.common.access_token)
    const common_color = useSelector(store => store.common.common_color)

    const [required_fields, setrequired_fields] = useState([])
    const [message_version, setmessage_version] = useState("")
    const [standard, setstandard] = useState('')
    const [message_type, setmessage_type] = useState('');
    const [payload, setpayload] = useState('');
    const [message_release_num, setmessage_release_num] = useState('');
    const [message_controlling_agency, setmessage_controlling_agency] = useState('');


    useEffect(() => {
        if (open && currentFile.id) {
            setmessage_version(currentFile.message_version);
            setstandard(currentFile.standard);
            setmessage_type(currentFile.message_type);
            setmessage_release_num(currentFile.message_release_num);
            setmessage_controlling_agency(currentFile.message_controlling_agency);
            currentFile.payload && setpayload(JSON.stringify(currentFile.payload));
        }
    }, [open, currentFile])

    const onCreateFile = () => {
        if (message_version) {
            var body = { "message_version": message_version, "message_release_num": message_release_num, "message_controlling_agency": message_controlling_agency, "standard": standard, "message_type": message_type, "payload": { "data": payload } };
            dispatch(createStandardFileProfile(accessToken, body));
            onClose();
        }
        else {
            dispatch(setNotification(NOTIFICATION_COLOUR.DANGER, 'File Name is required', true))
        }
    }

    const onUpdateFile = () => {
        if (message_version) {
            var body = { "message_version": message_version, "standard": standard, "message_release_num": message_release_num, "message_controlling_agency": message_controlling_agency, "message_type": message_type, "payload": { "data": payload } };
            dispatch(updateStandardFileProfile(accessToken, body, currentFile.id));
            onClose();
        }
        else {
            dispatch(setNotification(NOTIFICATION_COLOUR.DANGER, 'Name is required', true))
        }
    }

    const onClose = () => {
        setmessage_version("");
        setstandard("");
        setmessage_type("");
        setpayload("")
        setmessage_release_num("");
        setmessage_controlling_agency("")

        handleClose();
    }

    return (
        <React.Fragment>
            <Dialog
                open={open}
                keepMounted
                onClose={onClose}
                aria-describedby="alert-dialog-slide-description"
                maxWidth={'md'}
                fullWidth={true}
            >
                <Paper style={{ backgroundColor: common_color.BACKGROUND_COLOR, color: common_color.TEXT_COLOR }}>
                    <DialogTitle >
                        <MDBox
                            mx={0}
                            mt={0}
                            py={1}
                            px={2}
                            variant="gradient"
                            bgColor={sidenavColor}
                            borderRadius="md"
                            coloredShadow={sidenavColor}
                            style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
                        >
                            <MDTypography fontSize={13} color="white">
                                {type == 'edit' ? 'Edit' : 'Create'} Standard File Profile
                            </MDTypography>

                            <Tooltip title="Close" >
                                <CloseIcon fontSize='medium' color='white' style={{ cursor: "pointer" }} onClick={onClose} />
                            </Tooltip>
                        </MDBox>

                    </DialogTitle>
                    <DialogContent>

                        <MDBox px={1} >

                            <MDBox component="form" role="form">
                                <Row className='mt-3'>
                                    <Col md="6">
                                        <Row>
                                            <Col md="12" className="mb-3">
                                                <MDSelect
                                                    label="EDI Standard" variant="outlined" onChange={(e) => {
                                                        setstandard(e.target.value);
                                                    }}
                                                    required={true}
                                                    defaultValue={standard} value={standard}
                                                    data={
                                                        [
                                                            { label: "X12", value: "X12" },
                                                            { label: "EDIFACT", value: "EDIFACT" }
                                                        ]
                                                    } />
                                            </Col>
                                            <Col md="12" className="mb-3">
                                                <TextField
                                                    defaultValue={message_version} value={message_version}
                                                    type="text" label="Message Version" variant="outlined" required
                                                    onChange={(e) => { setmessage_version(e.target.value) }} fullWidth />
                                            </Col>
                                            {/* {standard == 'EDIFACT' && <Col md="12" className="mb-3">
                                                <TextField
                                                    defaultValue={message_release_num} value={message_release_num}
                                                    type="text" label="Message Release Number" variant="outlined" required
                                                    onChange={(e) => { setmessage_release_num(e.target.value) }} fullWidth />
                                            </Col>}
                                            {standard == 'EDIFACT' && <Col md="12" className="mb-3">
                                                <TextField
                                                    defaultValue={message_controlling_agency} value={message_controlling_agency}
                                                    type="text" label="Controlling Agency" variant="outlined" required
                                                    onChange={(e) => { setmessage_controlling_agency(e.target.value) }} fullWidth />
                                            </Col>} */}

                                            {(standard == 'EDIFACT') && <Col className="mb-3" md="12">
                                            <MDSelect
                                                label="Message Release Number"
                                                variant="outlined"
                                                required={true}
                                                onChange={(e) => {
                                                    setmessage_release_num(e.target.value);
                                                }}
                                                disabled={type == 'view'}
                                                value={message_release_num}
                                                data={RELEASE_NUM.map((item, index) => { return { label: item, value: item } })}
                                            />
                                        </Col>}

                                        {(standard == 'EDIFACT') && <Col className="mb-3" md="12">
                                            <MDSelect
                                                label="Message Controlling Agency"
                                                variant="outlined"
                                                required={true}
                                                onChange={(e) => {
                                                    setmessage_controlling_agency(e.target.value);
                                                }}
                                                disabled={type == 'view'}
                                                value={message_controlling_agency}
                                                data={CONTROLLING_AGENCY.map((item, index) => { return { label: item, value: item } })}
                                            />
                                        </Col>}
                                            <Col md="12" className="mb-3">
                                                <TextField
                                                    defaultValue={message_type} value={message_type}
                                                    type="text" label="Message Type" variant="outlined" required
                                                    onChange={(e) => { setmessage_type(e.target.value) }} fullWidth />
                                            </Col>
                                        </Row>
                                    </Col>
                                    <Col md="6">
                                        <TextField multiline rows={standard == 'EDIFACT' ? 13 : 7}
                                            type="text" label="Payload" variant="outlined"
                                            onChange={(e) => { setpayload(e.target.value) }} fullWidth
                                            value={payload} defaultValue={payload} />
                                    </Col>
                                </Row>
                            </MDBox>

                        </MDBox>
                    </DialogContent>
                    <DialogActions>
                        <MDButton onClick={onClose} style={{ marginRight: 10 }} >
                            Cancel
                        </MDButton>
                        {type == 'edit' ?
                            <MDButton style={{ width: 90 }} onClick={() => { onUpdateFile(); }} variant="gradient" color={sidenavColor} fullWidth>
                                Update
                            </MDButton>
                            :
                            <MDButton style={{ width: 90 }} onClick={() => { onCreateFile() }} variant="gradient" color={sidenavColor} fullWidth>
                                Create
                            </MDButton>
                        }
                    </DialogActions>
                </Paper>
            </Dialog>
        </React.Fragment>
    )
}
