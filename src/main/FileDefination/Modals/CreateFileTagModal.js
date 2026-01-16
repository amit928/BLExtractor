import { Autocomplete, Dialog, DialogActions, DialogContent, DialogTitle, Paper, Switch, TextField, Tooltip } from "@mui/material";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import MDSelect from "components/MDSelect";
import MDTypography from "components/MDTypography";
import { NOTIFICATION_COLOUR } from "lib/Constants";
import { validator } from "lib/Utils";
import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useMaterialUIController } from "context";
import { custom_validator } from "lib/Utils";
import { listItems } from "lib/Constants";
import { createFile, createFileTag, updateFileTag } from "../action";
import { setNotification } from "redux/action";
import { onSetNotification } from "redux/action";
import CloseIcon from '@mui/icons-material/Close';

export default function CreateFileTagModal({ open, handleClose, onCreate, type, currentFileTag }) {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { id } = useParams();

    const [controller] = useMaterialUIController();
    const { sidenavColor } = controller;

    const accessToken = useSelector(store => store.common.access_token)
    const common_color = useSelector(store => store.common.common_color)

    const [required_fields, setrequired_fields] = useState([])

    const [path, setpath] = useState("");
    const [value, setvalue] = useState("");
    const [value_check, setvalue_check] = useState(false);
    const [is_required, setis_required] = useState(false);
    const [data_type, setdata_type] = useState("");
    const [format_regex, setformat_regex] = useState("");
    const [min_length, setmin_length] = useState("");
    const [max_length, setmax_length] = useState("");
    const [is_looping, setis_looping] = useState(false);
    const [max_looping, setmax_looping] = useState(null);

    const handleBlur = (field_name) => {
        var fields = [...required_fields]
        fields.push(field_name)
        fields = [...new Set(fields)]
        setrequired_fields(fields)
    }

    const handleError = () => {
        var status = true;
        if (value_check) {
            status = value ? true : false
        }
        if (is_looping) {
            status = max_looping ? true : false
        }
        return status
    }

    useEffect(() => {
        if (open && currentFileTag.id) {
            setpath(currentFileTag.path);
            setvalue(currentFileTag.value);
            setvalue_check(currentFileTag.value_check);
            setis_required(currentFileTag.is_required);
            setdata_type(currentFileTag.data_type);
            setformat_regex(currentFileTag.format_regex);
            setmin_length(currentFileTag.min_length);
            setmax_length(currentFileTag.max_length);
            setis_looping(currentFileTag.is_looping);
            setmax_looping(currentFileTag.max_loop);
        }
    }, [open, currentFileTag])

    const onCreateFile = () => {

        if (path && data_type && handleError()) {
            var body = {
                'ddf': id,
                'path': path,
                'value': value,
                'value_check': value_check,
                'is_required': is_required,
                'data_type': data_type,
                'format_regex': format_regex,
                'min_length': min_length,
                'max_length': max_length,
                'is_looping': is_looping,
                'max_loop': max_looping
            };
            dispatch(createFileTag(accessToken, body))
            onCreate();
        }
        else {
            dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, 'Required field must not be blank', true))
        }
    }

    const onUpdateFile = () => {

        if (path && data_type && handleError()) {
            var body = {
                'ddf': id,
                'path': path,
                'value': value,
                'value_check': value_check,
                'is_required': is_required,
                'data_type': data_type,
                'format_regex': format_regex,
                'min_length': min_length,
                'max_length': max_length,
                'is_looping': is_looping,
                'max_loop': max_looping
            };
            dispatch(updateFileTag(accessToken, body, currentFileTag.id))
            onCreate();
        }
        else {
            dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, 'Required field must not be blank', true))
        }
    }

    const onClose = () => {

        setpath("");
        setvalue("");
        setvalue_check(false);
        setis_required(false);
        setdata_type("");
        setformat_regex("");
        setmin_length("");
        setmax_length("");
        setis_looping(false);
        setmax_looping(null);

        handleClose();
    }

    return <React.Fragment>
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
                            {type == 'edit' ? 'Edit' : 'Create'} File Defination
                        </MDTypography>

                        <Tooltip title="Close" >
                            <CloseIcon fontSize='medium' color='white' style={{ cursor: "pointer" }} onClick={onClose} />
                        </Tooltip>

                    </MDBox>
                </DialogTitle>
                <DialogContent>

                    <MDBox px={1} mt={3}>

                        {type == "edit" ?
                            <MDBox component="form" role="form">
                                <MDBox >
                                    <Row>
                                        <Col md="4">
                                            <MDBox display="flex" alignItems="center" className='mb-1 ms-3' style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }} >
                                                <MDTypography fontSize={13} fontWeight="light" style={{ color: common_color.TEXT_LIGHT_COLOR }} >Is Required</MDTypography>
                                                <Switch checked={is_required} onChange={(e) => { setis_required(!is_required) }} />
                                            </MDBox>
                                        </Col>
                                        <Col md="8" className="mb-3">
                                            <TextField
                                                error={custom_validator(true, path, "path", required_fields).status}
                                                helperText={custom_validator(true, path, "path", required_fields).helperText}
                                                defaultValue={path} value={path} InputLabelProps={{ shrink: true }}
                                                type="text" label="Path" variant="outlined" required
                                                onBlur={(e) => handleBlur('path')} onChange={(e) => { setpath(e.target.value) }} fullWidth />
                                        </Col>
                                        <Col md="4">
                                            <MDBox display="flex" alignItems="center" className='mb-1 ms-3' style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }} >
                                                <MDTypography fontSize={13} fontWeight="light" style={{ color: common_color.TEXT_LIGHT_COLOR }} >Value Check</MDTypography>
                                                <Switch checked={value_check} onChange={(e) => { setvalue_check(!value_check); }} />
                                            </MDBox>
                                        </Col>
                                        <Col md="8" className="mb-3">
                                            {
                                                value_check ?
                                                    <TextField
                                                        error={custom_validator(true, value, "value", required_fields).status}
                                                        helperText={custom_validator(true, value, "value", required_fields).helperText}
                                                        defaultValue={value} value={value} InputLabelProps={{ shrink: true }}
                                                        type="text" label="Value" variant="outlined" required
                                                        onBlur={(e) => handleBlur('value')} onChange={(e) => { setvalue(e.target.value) }} fullWidth />
                                                    :

                                                    <TextField
                                                        disabled
                                                        type="text" label="Value" variant="outlined" onChange={(e) => { setvalue(e.target.value) }} fullWidth />

                                            }
                                        </Col>
                                        <Col md="4" className="mb-3">
                                            <MDBox display="flex" alignItems="center" className='mb-1 ms-3' style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                                                <MDTypography fontSize={13} fontWeight="light" style={{ color: common_color.TEXT_LIGHT_COLOR }} >Is Looping</MDTypography>
                                                <Switch checked={is_looping} onChange={(e) => { setis_looping(!is_looping) }} />
                                            </MDBox>
                                        </Col>
                                        <Col md="8" className="mb-3">
                                            {
                                                is_looping ?
                                                    <TextField
                                                        error={custom_validator(true, max_looping, "max_looping", required_fields).status}
                                                        helperText={custom_validator(true, max_looping, "max_looping", required_fields).helperText}
                                                        type="number" label="Max Loop Count" variant="outlined" required
                                                        defaultValue={max_looping} value={max_looping} InputLabelProps={{ shrink: true }}
                                                        onBlur={(e) => handleBlur('max_looping')}
                                                        InputProps={{
                                                            inputProps: {
                                                                max: 999999, min: 2
                                                            }
                                                        }}
                                                        onChange={(e) => { setmax_looping(e.target.value) }} fullWidth />
                                                    :

                                                    <TextField
                                                        disabled
                                                        type="number" label="Max Loop Count" variant="outlined"
                                                        fullWidth value={max_looping} />

                                            }
                                        </Col>

                                        <Col md="6" className="mb-3">
                                            <MDSelect
                                                label="Data Type*" variant="outlined" onChange={(e) => {
                                                    setdata_type(e.target.value);
                                                }}
                                                value={data_type}
                                                data={
                                                    [
                                                        { label: "Integer", value: "Integer" },
                                                        { label: "Array", value: "Array" },
                                                        { label: "Float", value: "Float" },
                                                        { label: "String", value: "String" },
                                                        { label: "Boolean", value: "Boolean" },
                                                        { label: "Date", value: "Date" }
                                                    ]
                                                } />
                                        </Col>
                                        <Col md="6" className="mb-3">
                                            <TextField
                                                defaultValue={format_regex} value={format_regex} InputLabelProps={{ shrink: true }}
                                                type="text" label="Format Regex" variant="outlined"
                                                onChange={(e) => { setformat_regex(e.target.value) }} fullWidth />
                                        </Col>
                                        <Col md="6" className="mb-3">
                                            <TextField
                                                defaultValue={min_length} value={min_length} InputLabelProps={{ shrink: true }}
                                                type="number" label="Min Length" variant="outlined"
                                                InputProps={{
                                                    inputProps: {
                                                        max: 999999, min: is_required ? 1 : 0
                                                    }
                                                }}
                                                onChange={(e) => { setmin_length(e.target.value) }} fullWidth />
                                        </Col>
                                        <Col md="6" className="mb-3">
                                            <TextField
                                                defaultValue={max_length} value={max_length} InputLabelProps={{ shrink: true }}
                                                type="number" label="Max Length" variant="outlined"
                                                InputProps={{
                                                    inputProps: {
                                                        max: 999999, min: 1
                                                    }
                                                }}
                                                onChange={(e) => { setmax_length(e.target.value) }} fullWidth />
                                        </Col>

                                    </Row>
                                </MDBox>

                            </MDBox>
                            :
                            <MDBox component="form" role="form">

                                <MDBox >
                                    <Row>
                                        <Col md="4">
                                            <MDBox display="flex" alignItems="center" className='mb-1 ms-3' style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }} >
                                                <MDTypography fontSize={13} fontWeight="light" style={{ color: common_color.TEXT_LIGHT_COLOR }} >Is Required</MDTypography>
                                                <Switch checked={is_required} onChange={(e) => { setis_required(!is_required) }} />
                                            </MDBox>
                                        </Col>
                                        <Col md="8" className="mb-3">
                                            <TextField
                                                error={custom_validator(true, path, "path", required_fields).status}
                                                helperText={custom_validator(true, path, "path", required_fields).helperText}
                                                type="text" label="Path" variant="outlined" required
                                                onBlur={(e) => handleBlur('path')} onChange={(e) => { setpath(e.target.value) }} fullWidth />
                                        </Col>
                                        <Col md="4">
                                            <MDBox display="flex" alignItems="center" className='mb-1 ms-3' style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }} >
                                                <MDTypography fontSize={13} fontWeight="light" style={{ color: common_color.TEXT_LIGHT_COLOR }} >Value Check</MDTypography>
                                                <Switch checked={value_check} onChange={(e) => { setvalue_check(!value_check) }} />
                                            </MDBox>
                                        </Col>
                                        <Col md="8" className="mb-3">
                                            {
                                                value_check ?
                                                    <TextField
                                                        error={custom_validator(true, value, "value", required_fields).status}
                                                        helperText={custom_validator(true, value, "value", required_fields).helperText}
                                                        type="text" label="Value" variant="outlined" required
                                                        onBlur={(e) => handleBlur('value')} onChange={(e) => { setvalue(e.target.value) }} fullWidth />
                                                    :

                                                    <TextField disabled type="text" label="Value" variant="outlined" fullWidth />

                                            }
                                        </Col>
                                        <Col md="4" className="mb-3">
                                            <MDBox display="flex" alignItems="center" className='mb-1 ms-3' style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                                                <MDTypography fontSize={13} fontWeight="light" style={{ color: common_color.TEXT_LIGHT_COLOR }} >Is Looping</MDTypography>
                                                <Switch checked={is_looping} onChange={(e) => { setis_looping(!is_looping); }} />
                                            </MDBox>
                                        </Col>
                                        <Col md="8" className="mb-3">
                                            {
                                                is_looping ?
                                                    <TextField
                                                        error={custom_validator(true, max_looping, "max_looping", required_fields).status}
                                                        helperText={custom_validator(true, max_looping, "max_looping", required_fields).helperText}
                                                        type="number" label="Max Loop Count" variant="outlined" required
                                                        onBlur={(e) => handleBlur('max_looping')}
                                                        InputProps={{
                                                            inputProps: {
                                                                max: 999999, min: 2
                                                            }
                                                        }}
                                                        onChange={(e) => { setmax_looping(e.target.value) }} fullWidth value={max_looping} />
                                                    :

                                                    <TextField disabled type="number" label="Max Loop Count" variant="outlined" fullWidth />

                                            }
                                        </Col>

                                        <Col md="6" className="mb-3">
                                            <MDSelect
                                                label="Data Type*" variant="outlined" onChange={(e) => {
                                                    setdata_type(e.target.value);
                                                }}
                                                value={data_type}
                                                data={
                                                    [
                                                        { label: "Integer", value: "Integer" },
                                                        { label: "Array", value: "Array" },
                                                        { label: "Float", value: "Float" },
                                                        { label: "String", value: "String" },
                                                        { label: "Boolean", value: "Boolean" },
                                                        { label: "Date", value: "Date" }
                                                    ]
                                                } />
                                        </Col>
                                        <Col md="6" className="mb-3">
                                            <TextField
                                                type="text" label="Format Regex" variant="outlined"
                                                onChange={(e) => { setformat_regex(e.target.value) }} fullWidth />
                                        </Col>
                                        <Col md="6" className="mb-3">
                                            <TextField
                                                type="number" label="Min Length" variant="outlined"

                                                InputProps={{
                                                    inputProps: {
                                                        max: 999999, min: is_required ? 1 : 0
                                                    }
                                                }}
                                                onChange={(e) => { setmin_length(e.target.value) }} fullWidth />
                                        </Col>
                                        <Col md="6" className="mb-3">
                                            <TextField
                                                type="number" label="Max Length" variant="outlined"
                                                InputProps={{
                                                    inputProps: {
                                                        max: 999999, min: 1
                                                    }
                                                }}
                                                onChange={(e) => { setmax_length(e.target.value) }} fullWidth value={max_length} />
                                        </Col>

                                    </Row>
                                </MDBox>

                            </MDBox>}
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
                        <MDButton style={{ width: 90 }} onClick={() => { onCreateFile(); }} variant="gradient" color={sidenavColor} fullWidth>
                            Create
                        </MDButton>
                    }
                </DialogActions>
            </Paper>
        </Dialog>
    </React.Fragment>;
}
