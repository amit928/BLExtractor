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
import { createFile, createFileTag, updateFile } from '../action'
import { setNotification } from 'redux/reducer'
import { NOTIFICATION_COLOUR } from 'lib/Constants'
import MDSelect from 'components/MDSelect'
import CloseIcon from '@mui/icons-material/Close';

export default function CreateFileDefinationModal({ open, handleClose, onCreate, type, currentFile }) {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [controller] = useMaterialUIController();
    const { sidenavColor } = controller;

    const accessToken = useSelector(store => store.common.access_token)
    const common_color = useSelector(store => store.common.common_color)

    const [required_fields, setrequired_fields] = useState([])
    const [name, setname] = useState([])
    const [file_format, setfile_format] = useState('')
    const [status, setstatus] = useState(false);

    const handleBlur = (field_name) => {
        var fields = [...required_fields]
        fields.push(field_name)
        fields = [...new Set(fields)]
        setrequired_fields(fields)
    }


    useEffect(() => {
        if (open && currentFile.id) {
            setname(currentFile.file_profile_name);
            setfile_format(currentFile.file_format);
            setstatus(currentFile.status);
        }
    }, [open, currentFile])

    const onCreateFile = () => {
        if (name) {
            var body = { "file_profile_name": name, "file_format": file_format, "status": status };
            dispatch(createFile(accessToken, body));
            onClose();
        }
        else {
            dispatch(setNotification(NOTIFICATION_COLOUR.DANGER, 'File Name is required', true))
        }
    }

    const onUpdateFile = () => {
        if (name) {
            var body = { "file_profile_name": name, "file_format": file_format, "status": status };
            dispatch(updateFile(accessToken, body, currentFile.id));
            onClose();
        }
        else {
            dispatch(setNotification(NOTIFICATION_COLOUR.DANGER, 'Name is required', true))
        }
    }

    const onClose = () => {
        setname("");
        setfile_format("");
        setstatus(false);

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
                                {type == 'edit' ? 'Edit' : 'Create'} Custom File Profile
                            </MDTypography>

                            <Tooltip title="Close" >
                                <CloseIcon fontSize='medium' color='white' style={{ cursor: "pointer" }} onClick={onClose} />
                            </Tooltip>
                        </MDBox>

                    </DialogTitle>
                    <DialogContent>

                        <MDBox px={1} >

                            <MDBox component="form" role="form">
                                <Row>
                                    <Col md="12" className="mb-2">
                                        <MDBox display="flex" alignItems="center" className='mb-1 ms-2'>
                                            <MDTypography fontSize={13} fontWeight="light" style={{ color: common_color.TEXT_LIGHT_COLOR }} mr={2} >Status</MDTypography>
                                            <Switch checked={status} onChange={(e) => { setstatus(!status) }} />
                                        </MDBox>
                                    </Col>
                                    <Col md="4" className="mb-3">
                                        <MDSelect
                                            label="File Format" variant="outlined" onChange={(e) => {
                                                setfile_format(e.target.value);
                                            }}
                                            defaultValue={file_format} value={file_format}
                                            data={
                                                [
                                                    { label: "XML", value: "XML" },
                                                    { label: "CSV", value: "CSV" },
                                                    { label: "JSON", value: "JSON" }
                                                ]
                                            } />
                                    </Col>
                                    <Col md="8" className="mb-3">
                                        <TextField
                                            defaultValue={name} value={name}
                                            type="text" label="Custom File Profile Name" variant="outlined" required
                                            onChange={(e) => { setname(e.target.value) }} fullWidth />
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
