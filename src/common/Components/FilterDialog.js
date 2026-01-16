import { Drawer, Grid, Paper, Switch, TextField } from '@mui/material'
import MDBox from 'components/MDBox'
import MDButton from 'components/MDButton';
import MDSelect from 'components/MDSelect';
import MDTypography from 'components/MDTypography'
import { useMaterialUIController } from 'context';
import { FILE_FORMATS } from 'lib/Constants';
import { NOTIFICATION_COLOUR } from 'lib/Constants';
import { CONVERSION_TYPES } from 'lib/Constants';
import { PROTOCOLS } from 'lib/Constants';
import { getCustomFileProfileListByFormat } from 'main/TradingPartner/action';
import { getStandardFileProfileListByFormat } from 'main/TradingPartner/action';
import React, { useState } from 'react'
import { Col, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { onSetNotification } from 'redux/action';
import { setLoading } from 'redux/reducer';

export default function FilterDialog({ open, onClose, currentPage, onSubmit, onReset }) {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [controller] = useMaterialUIController();
    const { sidenavColor } = controller;

    const accessToken = useSelector(store => store.common.access_token)
    const common_color = useSelector(store => store.common.common_color)
    const profileSetupList = useSelector(store => store.tradingpartner.profileSetupList)

    const [file_profile_name, setfile_profile_name] = useState("")
    const [file_format, setfile_format] = useState("")

    const [path, setpath] = useState("");
    const [value, setvalue] = useState("");
    const [value_check, setvalue_check] = useState(null);
    const [is_required, setis_required] = useState(null);
    const [data_type, setdata_type] = useState("");
    const [format_regex, setformat_regex] = useState("");
    const [min_length, setmin_length] = useState("");
    const [max_length, setmax_length] = useState("");
    const [is_looping, setis_looping] = useState(null);
    const [max_looping, setmax_looping] = useState("");

    const [name, setname] = useState("");
    const [description, setdescription] = useState("");


    const [codelist_name, setcodelist_name] = useState("");
    const [lookup_value, setlookup_value] = useState("");
    const [replace_value1, setreplace_value1] = useState("");
    const [replace_value2, setreplace_value2] = useState("");
    const [replace_value3, setreplace_value3] = useState("");
    const [replace_value4, setreplace_value4] = useState("");
    const [replace_value5, setreplace_value5] = useState("");
    const [replace_value6, setreplace_value6] = useState("");
    const [replace_value7, setreplace_value7] = useState("");
    const [sender_id, setsender_id] = useState("")
    const [receiver_id, setreceiver_id] = useState("")
    const [message_type, setmessage_type] = useState("")
    const [status, setstatus] = useState(null);
    const [message_version, setmessage_version] = useState("")


    const [partner_profile_name, setpartner_profile_name] = useState("");
    const [timezone, settimezone] = useState("");
    const [address1, setaddress1] = useState("");
    const [address2, setaddress2] = useState("");
    const [country, setcountry] = useState("");
    const [city, setcity] = useState("");
    const [state, setstate] = useState("");
    const [postal_code, setpostal_code] = useState("");
    const [language, setlanguage] = useState("");
    const [tax_id, settax_id] = useState("");
    const [contact_email, setcontact_email] = useState("");
    const [contact_name, setcontact_name] = useState("");
    const [contact_number, setcontact_number] = useState("");
    const [payment_terms, setpayment_terms] = useState("");
    const [currency, setcurrency] = useState("");
    const [notes, setnotes] = useState("");


    const [contractName, setContractName] = useState("");
    const [senderProfileId, setSenderProfileId] = useState("");
    const [receiverProfileId, setReceiverProfileId] = useState("");


    const [connectivity_profile_name, setconnectivity_profile_name] = useState("");
    const [connectivity_protocol, setconnectivity_protocol] = useState("");
    const [direction, setdirection] = useState('');


    const [standard, setstandard] = useState('')

    const [map_name, setmap_name] = useState('')
    // const [in_file_format, setin_file_format] = useState('')
    // const [out_file_format, setout_file_format] = useState('')


    const [in_file_format, setin_file_format] = useState("");
    const [out_file_format, setout_file_format] = useState("");

    const [in_message_version, setin_message_version] = useState("");
    const [in_message_version_list, setin_message_version_list] = useState([]);

    const [out_message_version, setout_message_version] = useState("");
    const [out_message_version_list, setout_message_version_list] = useState([]);

    const [in_message_type_list, setin_message_type_list] = useState([]);
    const [out_message_type_list, setout_message_type_list] = useState([]);

    const [in_message_type, setin_message_type] = useState("");
    const [out_message_type, setout_message_type] = useState("");
    const [in_file_profile, setin_file_profile] = useState("");
    const [out_file_profile, setout_file_profile] = useState("");

    const [in_file_profile_list, setin_file_profile_list] = useState("");
    const [out_file_profile_list, setout_file_profile_list] = useState("");

    const [wfid, setWfid] = useState('');
    const [messageType, setMessageType] = useState('');
    const [documentDate, setDocumentDate] = useState('');
    const [sourceConnectivityProfile, setSourceConnectivityProfile] = useState('');
    const [sourceConnectivityProtocol, setSourceConnectivityProtocol] = useState('');
    const [tpProfileContract, setTpProfileContract] = useState('');
    const [senderId, setSenderId] = useState('');
    const [senderProfile, setSenderProfile] = useState('');
    const [receiverId, setReceiverId] = useState('');
    const [receiverProfile, setReceiverProfile] = useState('');
    const [mapName, setMapName] = useState('');
    const [destinationConnectivityProfile, setDestinationConnectivityProfile] = useState('');
    const [destinationConnectivityProtocol, setDestinationConnectivityProtocol] = useState('');
    const [inFileSize, setInFileSize] = useState('');
    const [outFileSize, setOutFileSize] = useState('');
    const [fileName, setFileName] = useState('');
    const [originalFileName, setOriginalFileName] = useState('');
    const [documentSourceUrl, setDocumentSourceUrl] = useState('');
    const [connectivityType, setConnectivityType] = useState('');
    const [isProcess, setIsProcess] = useState(null);
    const [isValid, setIsValid] = useState(null);
    const [fileType, setFileType] = useState('');

    const [type, setType] = useState('');
    const [code, setCode] = useState('');
    const [message, setMessage] = useState('');
    const [requiredNotification, setRequiredNotification] = useState(null);
    const [email, setEmail] = useState('');
    const [tradingPartnerId, setTradingPartnerId] = useState('');


    const on_get_message_type_list = (type, standard, message_version) => {
        if (standard == 'X12' || standard == 'EDIFACT') {
            dispatch(setLoading(true));
            getStandardFileProfileListByFormat(accessToken,
                { "standard": standard, 'status': true, "message_version": message_version },
                (successResponse) => {
                    if (type == 'sender') {
                        setin_message_type_list(successResponse.results);
                    }
                    if (type == 'receiver') {
                        setout_message_type_list(successResponse.results);
                    }
                    dispatch(setLoading(false));
                },
                (errorResponse) => {
                    dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, errorResponse, true))
                    dispatch(setLoading(false));
                }
            )
        }
    }

    const on_get_message_version_list = (type, standard, message_version = "") => {
        if (standard == 'X12' || standard == 'EDIFACT') {
            dispatch(setLoading(true));
            getStandardFileProfileListByFormat(accessToken,
                { "standard": standard, 'status': true, "allow_duplicate": false },
                (successResponse) => {
                    if (type == 'sender') {
                        setin_message_version_list(successResponse.results);
                        if (message_version) {
                            on_get_message_type_list('sender', standard, getMessageVersionName(successResponse.results, message_version))
                        }
                    }
                    if (type == 'receiver') {
                        setout_message_version_list(successResponse.results);
                        if (message_version) {
                            on_get_message_type_list('receiver', standard, getMessageVersionName(successResponse.results, message_version))
                        }
                    }
                    dispatch(setLoading(false));
                },
                (errorResponse) => {
                    dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, errorResponse, true))
                    dispatch(setLoading(false));
                }
            )
        }
        else {
            dispatch(setLoading(true));
            getCustomFileProfileListByFormat(accessToken,
                { "file_format": standard, 'status': true },
                (successResponse) => {
                    if (type == 'sender') {
                        setin_file_profile_list(successResponse.results);
                    }
                    if (type == 'receiver') {
                        setout_file_profile_list(successResponse.results);
                    }
                    dispatch(setLoading(false));
                },
                (errorResponse) => {
                    dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, errorResponse, true))
                    dispatch(setLoading(false));
                }
            )
        }

    }

    const getMessageVersionName = (list, id) => {
        var name = "";
        list.length > 0 && list.map((item, index) => {
            if (item.id == id) {
                name = item.message_version
            }
        })
        return name;
    }



    const onApplyFilter = () => {
        if (currentPage == "file_profile") {
            onSubmit(status, file_profile_name, file_format)
        }
        if (currentPage == "file_defination") {
            onSubmit(path, value, value_check, is_required, data_type, format_regex, min_length, max_length, is_looping, max_looping)
        }
        if (currentPage == "codelist") {
            onSubmit(status, name, description)
        }
        if (currentPage == "codelist_library") {
            onSubmit(lookup_value, replace_value1, replace_value2, replace_value3, replace_value4, replace_value5, replace_value6, replace_value7, sender_id, receiver_id, message_type, message_version)
        }
        if (currentPage == "partner_profile_setup") {
            onSubmit(partner_profile_name, timezone, address1, address2, country, city, state, postal_code, language, tax_id, contact_email, contact_name, contact_number, payment_terms, currency, notes)
        }
        if (currentPage == "partner_contract_setup") {
            onSubmit(status, contractName, senderProfileId, receiverProfileId)
        }
        if (currentPage == "connectivity_setup") {
            onSubmit(status, connectivity_profile_name, connectivity_protocol, direction)
        }
        if (currentPage == "standard_file_profile") {
            onSubmit(standard, message_version, message_type)
        }
        if (currentPage == "map_library") {
            onSubmit(map_name, in_file_format, in_message_version, in_message_type, in_file_profile, out_file_format, out_message_version, out_message_type, out_file_profile)
        }
        if (currentPage == "log_tracker") {
            onSubmit(wfid,
                messageType,
                documentDate,
                sourceConnectivityProfile,
                sourceConnectivityProtocol,
                tpProfileContract,
                senderId,
                senderProfile,
                receiverId,
                receiverProfile,
                mapName,
                destinationConnectivityProfile,
                destinationConnectivityProtocol,
                inFileSize,
                outFileSize,
                fileName,
                originalFileName,
                documentSourceUrl,
                connectivityType,
                isProcess,
                isValid,
                fileType)
        }
        if (currentPage == "error-warning-info") {
            onSubmit(type, code, message, requiredNotification, email, tradingPartnerId,)
        }
    }

    const onResetFilter = () => {
        if (currentPage == "file_profile") {
            setstatus(null);
            setfile_profile_name("")
            setfile_format("")
        }

        if (currentPage == "file_defination") {
            setpath("");
            setvalue("");
            setvalue_check(null);
            setis_required(null);
            setdata_type("");
            setformat_regex("");
            setmin_length("");
            setmax_length("");
            setis_looping(null);
            setmax_looping("");
        }

        if (currentPage == "codelist") {
            setstatus(null);
            setname("")
            setdescription("")
        }

        if (currentPage == "codelist_library") {
            setcodelist_name("");
            setlookup_value("");
            setreplace_value1("");
            setreplace_value2("");
            setreplace_value3("");
            setreplace_value4("");
            setreplace_value5("");
            setreplace_value6("");
            setreplace_value7("");
            setsender_id("");
            setreceiver_id("");
            setmessage_type("");
            setstatus(null);
            setmessage_version("");
        }

        if (currentPage == "partner_profile_setup") {
            setpartner_profile_name("");
            settimezone("");
            setaddress1("");
            setaddress2("");
            setcountry("");
            setcity("");
            setstate("");
            setpostal_code("");
            setlanguage("");
            settax_id("");
            setcontact_email("");
            setcontact_name("");
            setcontact_number("");
            setpayment_terms("");
            setcurrency("");
            setnotes("");
        }

        if (currentPage == "partner_contract_setup") {
            setstatus(null);
            setContractName("");
            setSenderProfileId("");
            setReceiverProfileId("");
        }

        if (currentPage == "connectivity_setup") {
            setstatus(null);
            setconnectivity_profile_name("");
            setconnectivity_protocol("");
            setdirection("");
        }

        if (currentPage == "standard_file_profile") {
            setstandard("");
            setmessage_version("");
            setmessage_type("");
        }

        if (currentPage == "map_library") {
            setmap_name("");
            setin_file_format("");
            setout_file_format("");
            setin_message_type("")
            setout_message_type("")
            setin_message_version("")
            setout_message_version("")
            setin_file_profile("")
            setout_file_profile("")
        }

        if (currentPage == 'log_tracker') {
            setWfid('')
            setMessageType('')
            setDocumentDate('')
            setSourceConnectivityProfile('')
            setSourceConnectivityProtocol('')
            setTpProfileContract('')
            setSenderId('')
            setSenderProfile('')
            setReceiverId('')
            setReceiverProfile('')
            setMapName('')
            setDestinationConnectivityProfile('')
            setDestinationConnectivityProtocol('')
            setInFileSize('')
            setOutFileSize('')
            setFileName('')
            setOriginalFileName('')
            setDocumentSourceUrl('')
            setConnectivityType('')
            setIsProcess(null)
            setIsValid(null)
            setFileType('')
        }

        onReset();
        onClose();

        // window.location.reload();
    }

    return (
        <React.Fragment>
            <Drawer open={open} anchor='right' style={{ width: "20vw" }} onClose={() => onClose()}>
                <MDBox
                    // mx={1}
                    m={2}
                    py={1}
                    px={2}
                    variant="gradient"
                    bgColor={sidenavColor}
                    borderRadius="md"
                    coloredShadow={sidenavColor}
                >
                    <MDTypography fontSize={13} color="white">
                        Filter
                    </MDTypography>
                </MDBox>

                <MDBox px={2} pb={2} style={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", borderBottom: "0.5px solid #f2f2f2" }} >
                    <MDButton size="small" onClick={onResetFilter} style={{ marginRight: 10, backgroundColor: common_color.BACKGROUND_COLOR }} >
                        Reset
                    </MDButton>
                    <MDButton size="small" style={{ width: 70 }} onClick={onApplyFilter} variant="gradient" color={sidenavColor} fullWidth>
                        Apply
                    </MDButton>
                </MDBox>

                <MDBox px={4} py={2} sx={{ overflowY: "auto" }} >

                    {currentPage == "file_profile" &&
                        <MDBox component="form" role="form">
                            <MDBox >
                                <Row>
                                    <Col md="12" className="mb-3">
                                        <MDSelect
                                            defaultValue={status} value={status}
                                            label="Status" variant="outlined" onChange={(e) => {
                                                setstatus(e.target.value);
                                            }}
                                            data={
                                                [
                                                    { label: "Active", value: true },
                                                    { label: "Inactive", value: false }
                                                ]
                                            } />
                                    </Col>
                                    <Col md="12" className="mb-3">
                                        <MDSelect
                                            label="File Format" variant="outlined" onChange={(e) => {
                                                setfile_format(e.target.value);
                                            }}
                                            value={file_format}
                                            data={
                                                [
                                                    { label: "XML", value: "XML" },
                                                    { label: "CSV", value: "CSV" },
                                                    { label: "JSON", value: "JSON" }
                                                ]
                                            } />
                                    </Col>
                                    <Col md="12" className="mb-3">
                                        <TextField
                                            defaultValue={file_profile_name} value={file_profile_name}
                                            type="text" label="Custom File Profile Name" variant="outlined"
                                            onChange={(e) => { setfile_profile_name(e.target.value) }} fullWidth />
                                    </Col>

                                </Row>
                            </MDBox>

                        </MDBox>
                    }
                    {
                        currentPage == "file_defination" &&
                        <MDBox component="form" role="form">
                            <Row>
                                <Col md="12" className="mb-3">
                                    <MDSelect
                                        defaultValue={is_required} value={is_required}
                                        label="Is Required" variant="outlined" onChange={(e) => {
                                            setis_required(e.target.value);
                                        }}
                                        data={
                                            [
                                                { label: "YES", value: true },
                                                { label: "NO", value: false }
                                            ]
                                        } />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        type="text" label="Path" variant="outlined"
                                        onChange={(e) => { setpath(e.target.value) }} fullWidth />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <MDSelect
                                        defaultValue={value_check} value={value_check}
                                        label="Value Check" variant="outlined" onChange={(e) => {
                                            setvalue_check(e.target.value);
                                        }}
                                        data={
                                            [
                                                { label: "YES", value: true },
                                                { label: "NO", value: false }
                                            ]
                                        } />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        type="text" label="Value" variant="outlined"
                                        onChange={(e) => { setvalue(e.target.value) }} fullWidth />

                                </Col>
                                <Col md="12" className="mb-3">
                                    <MDSelect
                                        defaultValue={is_looping} value={is_looping}
                                        label="Is Looping" variant="outlined" onChange={(e) => {
                                            setis_looping(e.target.value);
                                        }}
                                        data={
                                            [
                                                { label: "YES", value: true },
                                                { label: "NO", value: false }
                                            ]
                                        } />
                                </Col>
                                <Col md="12" className="mb-3">

                                    <TextField
                                        type="number" label="Max Loop Count" variant="outlined"
                                        onChange={(e) => { e.target.value > 2 ? setmax_looping(e.target.value) : setmax_looping(2) }} fullWidth value={max_looping} />
                                </Col>

                                <Col md="12" className="mb-3">
                                    <MDSelect
                                        label="Data Type" variant="outlined" onChange={(e) => {
                                            setdata_type(e.target.value);
                                        }}
                                        value={data_type}
                                        data={
                                            [
                                                { label: "Integer", value: "Int" },
                                                { label: "Array", value: "Array" },
                                                { label: "Float", value: "Float" },
                                                { label: "String", value: "String" },
                                                { label: "Boolean", value: "Boolean" },
                                                { label: "Date", value: "Date" }
                                            ]
                                        } />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        type="text" label="Format Regex" variant="outlined"
                                        onChange={(e) => { setformat_regex(e.target.value) }} fullWidth />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        type="number" label="Min Length" variant="outlined"
                                        onChange={(e) => { e.target.value > 1 ? setmin_length(e.target.value) : setmin_length(1) }} fullWidth value={min_length} />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        type="number" label="Max Length" variant="outlined"
                                        onChange={(e) => { e.target.value > 1 ? setmax_length(e.target.value) : setmax_length(1) }} fullWidth value={max_length} />
                                </Col>

                            </Row>
                        </MDBox>
                    }

                    {currentPage == "codelist" &&
                        <MDBox component="form" role="form">
                            <MDBox >
                                <Row>
                                    <Col md="12" className="mb-3">
                                        <MDSelect
                                            defaultValue={status} value={status}
                                            label="Status" variant="outlined" onChange={(e) => {
                                                setstatus(e.target.value);
                                            }}
                                            data={
                                                [
                                                    { label: "Active", value: true },
                                                    { label: "Inactive", value: false }
                                                ]
                                            } />
                                    </Col>
                                    <Col md="12" className="mb-3">
                                        <TextField
                                            defaultValue={name} value={name}
                                            type="text" label="Codelist Name" variant="outlined"
                                            onChange={(e) => { setname(e.target.value) }} fullWidth />
                                    </Col>
                                    <Col md="12" className="mb-3">
                                        <TextField
                                            defaultValue={description} value={description}
                                            type="text" label="Description" variant="outlined"
                                            onChange={(e) => { setdescription(e.target.value) }} fullWidth />
                                    </Col>

                                </Row>
                            </MDBox>

                        </MDBox>
                    }

                    {currentPage == "codelist_library" &&
                        <MDBox component="form" role="form">
                            <MDBox >
                                <Row>
                                    <Col md="12" className='mb-3'>
                                        <TextField type="text" label="Sender Id" variant="outlined" fullWidth value={sender_id} onChange={(e) => { setsender_id(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={receiver_id} value={receiver_id} type="text" label="Receiver Id" variant="outlined" fullWidth onChange={(e) => { setreceiver_id(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={lookup_value} value={lookup_value} type="text" label="LookUp Value" variant="outlined" fullWidth onChange={(e) => { setlookup_value(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className="mb-3">
                                        <TextField type="text" defaultValue={message_version} value={message_version} label="Message Version" variant="outlined" fullWidth onChange={(e) => { setmessage_version(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={message_type} value={message_type} type="text" label="Message Type" variant="outlined" fullWidth onChange={(e) => { setmessage_type(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={replace_value1} value={replace_value1} type="text" label="Replace Value 1" variant="outlined" fullWidth onChange={(e) => { setreplace_value1(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={replace_value2} value={replace_value2} type="text" label="Replace Value 2" variant="outlined" fullWidth onChange={(e) => { setreplace_value2(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={replace_value3} value={replace_value3} type="text" label="Replace Value 3" variant="outlined" fullWidth onChange={(e) => { setreplace_value3(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={replace_value4} value={replace_value4} type="text" label="Replace Value 4" variant="outlined" fullWidth onChange={(e) => { setreplace_value4(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={replace_value5} value={replace_value5} type="text" label="Replace Value 5" variant="outlined" fullWidth onChange={(e) => { setreplace_value5(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={replace_value6} value={replace_value6} type="text" label="Replace Value 6" variant="outlined" fullWidth onChange={(e) => { setreplace_value6(e.target.value) }} />
                                    </Col>
                                    <Col md="12" className='mb-3'>
                                        <TextField defaultValue={replace_value7} value={replace_value7} type="text" label="Replace Value 7" variant="outlined" fullWidth onChange={(e) => { setreplace_value7(e.target.value) }} />
                                    </Col>
                                </Row>
                            </MDBox>

                        </MDBox>
                    }


                    {currentPage == "partner_profile_setup" &&
                        <MDBox component="form" role="form">
                            <MDBox >
                                <Row>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={partner_profile_name} value={partner_profile_name}
                                            type="text" label="Partner Profile Name" variant="outlined" fullWidth onChange={(e) => { setpartner_profile_name(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={address1} value={address1} type="text" label="Address 1" variant="outlined" fullWidth onChange={(e) => { setaddress1(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={address2} value={address2} type="text" label="Address 2" variant="outlined" fullWidth onChange={(e) => { setaddress2(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={country} value={country} type="text" label="Country" variant="outlined" fullWidth onChange={(e) => { setcountry(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={state} value={state} type="text" label="State" variant="outlined" fullWidth onChange={(e) => { setstate(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={city} value={city} type="text" label="City" variant="outlined" fullWidth onChange={(e) => { setcity(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={postal_code} value={postal_code} type="number" label="Postal Code" variant="outlined" fullWidth onChange={(e) => { setpostal_code(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <MDSelect
                                            label="Timezone" variant="outlined" onChange={(e) => { settimezone(e.target.value) }} value={timezone} data={[
                                                { label: "UTC", value: "UTC" },
                                                { label: "IST", value: "IST" },
                                            ]} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={language} value={language} type="text" label="Language" variant="outlined" fullWidth onChange={(e) => { setlanguage(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={tax_id} value={tax_id} type="text" label="Tax Id" variant="outlined" onChange={(e) => { settax_id(e.target.value) }} fullWidth />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={contact_name} value={contact_name} type="text" label="Contact Name" variant="outlined" fullWidth onChange={(e) => { setcontact_name(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={contact_email} value={contact_email} type="text" label="Contact Email" variant="outlined" fullWidth onChange={(e) => { setcontact_email(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={contact_number} value={contact_number} type="text" label="Contact Number" variant="outlined" fullWidth onChange={(e) => { setcontact_number(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={payment_terms} value={payment_terms} type="text" label="Payment Terms" variant="outlined" fullWidth onChange={(e) => { setpayment_terms(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={currency} value={currency} type="text" label="Currency" variant="outlined" fullWidth onChange={(e) => { setcurrency(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <TextField
                                            defaultValue={notes} value={notes} type="text" label="Notes" variant="outlined" fullWidth onChange={(e) => { setnotes(e.target.value) }} />
                                    </Col>
                                </Row>
                            </MDBox>

                        </MDBox>
                    }

                    {
                        currentPage == "partner_contract_setup" &&
                        <MDBox component="form" role="form" >
                            <MDBox >
                                <Row>
                                    <Col md={"12"} className="mb-3"  >
                                        <MDSelect
                                            defaultValue={status} value={status}
                                            label="Status" variant="outlined" onChange={(e) => {
                                                setstatus(e.target.value);
                                            }}
                                            data={
                                                [
                                                    { label: "Active", value: true },
                                                    { label: "Inactive", value: false }
                                                ]
                                            } />
                                    </Col>
                                    <Col className="mb-3" md={"12"}>
                                        <TextField type="text" label="Contract Name" variant="outlined" fullWidth value={contractName} onChange={(e) => { setContractName(e.target.value) }} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <MDSelect
                                            label="Partner Sender Profile" variant="outlined" onChange={(e) => { setSenderProfileId(e.target.value) }}
                                            value={senderProfileId}
                                            data={(profileSetupList.results && profileSetupList.results.length > 0) ?
                                                profileSetupList.results.map((item, index) => { return { label: item.partner_profile_name, value: item.id } }) : []} />
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <MDSelect
                                            label="Partner Receiver Profile" variant="outlined"
                                            onChange={(e) => { setReceiverProfileId(e.target.value) }}
                                            value={receiverProfileId}
                                            data={(profileSetupList.results && profileSetupList.results.length > 0) ?
                                                profileSetupList.results.map((item, index) => { return { label: item.partner_profile_name, value: item.id } }) : []} />
                                    </Col>
                                </Row>
                            </MDBox>
                        </MDBox>
                    }

                    {
                        currentPage == "connectivity_setup" &&
                        <MDBox component="form" role="form">
                            <MDBox >
                                <Row>
                                    <Col md={"12"} className="mb-3"  >
                                        <MDSelect
                                            defaultValue={status} value={status}
                                            label="Status" variant="outlined" onChange={(e) => {
                                                setstatus(e.target.value);
                                            }}
                                            data={
                                                [
                                                    { label: "Active", value: true },
                                                    { label: "Inactive", value: false }
                                                ]
                                            } />
                                    </Col>

                                    <Col md="12" className="mb-3">
                                        <MDSelect
                                            onChange={(e) => { setdirection(e.target.value) }}
                                            variant="outlined"
                                            label="Direction"
                                            value={direction}

                                            data={[{ label: "GET", value: "GET" }, { label: "PUT", value: "PUT" }]}
                                        />
                                    </Col>
                                    <Col md="12" className="mb-3">
                                        <MDSelect
                                            onChange={(e) => { setconnectivity_protocol(e.target.value) }}
                                            variant="outlined"
                                            label="Connectivity Protocol"
                                            value={connectivity_protocol ?? ""}
                                            data={PROTOCOLS}
                                        />
                                    </Col>
                                    <Col md="12" className="mb-3" >
                                        <TextField type="text" label="Connectivity Profile Name" variant="outlined" value={connectivity_profile_name} onChange={(e) => { setconnectivity_profile_name(e.target.value) }} fullWidth />
                                    </Col>
                                </Row>
                            </MDBox>
                        </MDBox>
                    }


                    {
                        currentPage == "standard_file_profile" &&
                        <MDBox component="form" role="form">
                            <MDBox >
                                <Row>
                                    <Col md="12" className="mb-3">
                                        <MDSelect
                                            label="EDI Standard" variant="outlined" onChange={(e) => {
                                                setstandard(e.target.value);
                                            }}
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
                                            type="text" label="Message Version" variant="outlined"
                                            onChange={(e) => { setmessage_version(e.target.value) }} fullWidth />
                                    </Col>
                                    <Col md="12" className="mb-3">
                                        <TextField
                                            defaultValue={message_type} value={message_type}
                                            type="text" label="Message Type" variant="outlined"
                                            onChange={(e) => { setmessage_type(e.target.value) }} fullWidth />
                                    </Col>
                                </Row>
                            </MDBox>
                        </MDBox>
                    }


                    {
                        currentPage == "map_library" &&
                        <MDBox component="form" role="form">
                            <MDBox >
                                <Row>
                                    <Col md="12" className="mb-3">
                                        <TextField
                                            defaultValue={map_name} value={map_name}
                                            type="text" label="Map Name" variant="outlined"
                                            onChange={(e) => { setmap_name(e.target.value) }} fullWidth />
                                    </Col>

                                    <Col className="mb-3" md="12">
                                        <MDSelect
                                            label="In File Format"
                                            variant="outlined"
                                            onChange={(e) => { setin_file_format(e.target.value); on_get_message_version_list('sender', e.target.value) }}
                                            value={in_file_format}

                                            data={FILE_FORMATS}
                                        />
                                    </Col>
                                    <Col md={12}>
                                        <Row>

                                            {
                                                // (in_file_format == 'X12' || in_file_format == 'EDIFACT') && 
                                                <Col className="mb-3" md="12">
                                                    <MDSelect
                                                        label="In Message Version"
                                                        variant="outlined"
                                                        onChange={(e) => {
                                                            setin_message_version(e.target.value);
                                                            in_message_version_list.length > 0 && on_get_message_type_list('sender', in_file_format, e.target.value)
                                                        }}
                                                        value={in_message_version}
                                                        onClick={() => { in_message_version_list.length == 0 && dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Please Choose In File Format First", true)) }}

                                                        data={in_message_version_list.length > 0 ? in_message_version_list.map((item) => ({ label: item.message_version, value: item.message_version })) : []}
                                                    />
                                                </Col>}


                                            {
                                                // (in_file_format == 'X12' || in_file_format == 'EDIFACT') && 
                                                <Col className="mb-3" md="12">
                                                    <MDSelect
                                                        label="In Message Type"
                                                        variant="outlined"

                                                        onChange={(e) => setin_message_type(e.target.value)}
                                                        value={in_message_type}
                                                        onClick={() => { in_message_type_list.length == 0 && dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Please Choose In Message Version First", true)) }}
                                                        data={in_message_type_list.length > 0 ? in_message_type_list.map((item) => ({ label: item.message_type, value: item.message_type })) : []}
                                                    />
                                                </Col>}


                                            {
                                                // (in_file_format == 'JSON' || in_file_format == 'XML' || in_file_format == 'CSV') && 
                                                <Col className="mb-3" md="12">
                                                    <MDSelect
                                                        label="In File Profile"
                                                        variant="outlined"

                                                        onChange={(e) => setin_file_profile(e.target.value)}
                                                        value={in_file_profile}

                                                        onClick={() => { in_file_profile_list.length == 0 && dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Please Choose In File Format First", true)) }}

                                                        data={in_file_profile_list.length > 0 ? in_file_profile_list.map((item) => ({ label: item.file_profile_name, value: item.file_profile_name })) : []}
                                                    />
                                                </Col>}

                                        </Row>
                                    </Col>
                                    <Col className="mb-3" md="12">
                                        <MDSelect
                                            label="Out File Format"
                                            variant="outlined"
                                            onChange={(e) => { setout_file_format(e.target.value); on_get_message_version_list('receiver', e.target.value) }}
                                            value={out_file_format}

                                            data={FILE_FORMATS}
                                        />
                                    </Col>
                                    <Col md={12}>

                                        <Row>

                                            {
                                                // (out_file_format == 'X12' || out_file_format == 'EDIFACT') && 
                                                <Col className="mb-3" md="12">
                                                    <MDSelect
                                                        label="Out Message Version"
                                                        variant="outlined"

                                                        onChange={(e) => {
                                                            setout_message_version(e.target.value);
                                                            out_message_version_list.length > 0 && on_get_message_type_list('receiver', out_file_format, e.target.value)
                                                        }}
                                                        onClick={() => { out_message_version_list.length == 0 && dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Please Choose Out File Format First", true)) }}

                                                        value={out_message_version}
                                                        data={out_message_version_list.length > 0 ? out_message_version_list.map((item) => ({ label: item.message_version, value: item.message_version })) : []}
                                                    />
                                                </Col>}


                                            {
                                                // (out_file_format == 'X12' || out_file_format == 'EDIFACT') && 
                                                <Col className="mb-3" md="12">
                                                    <MDSelect
                                                        label="Out Message Type"
                                                        variant="outlined"

                                                        onChange={(e) => setout_message_type(e.target.value)}
                                                        value={out_message_type}

                                                        onClick={() => { out_message_type_list.length == 0 && dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Please Choose Out Message Version First", true)) }}

                                                        data={out_message_type_list.length > 0 ? out_message_type_list.map((item) => ({ label: item.message_type, value: item.message_type })) : []}
                                                    />
                                                </Col>}


                                            {
                                                // (out_file_format == 'JSON' || out_file_format == 'XML' || out_file_format == 'CSV') && 
                                                <Col className="mb-3" md="12">
                                                    <MDSelect
                                                        label="Out File Profile"
                                                        variant="outlined"

                                                        onClick={() => { out_file_profile_list.length == 0 && dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Please Choose Out File Format First", true)) }}

                                                        onChange={(e) => setout_file_profile(e.target.value)}
                                                        value={out_file_profile}
                                                        data={out_file_profile_list.length > 0 ? out_file_profile_list.map((item) => ({ label: item.file_profile_name, value: item.file_profile_name })) : []}
                                                    />
                                                </Col>}

                                        </Row>
                                    </Col>
                                </Row>
                            </MDBox>
                        </MDBox>
                    }

                    {
                        currentPage == "log_tracker" &&
                        <MDBox component="form" role="form">
                            <Row>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Workflow Id"
                                        variant="outlined"
                                        value={wfid}
                                        onChange={(e) => setWfid(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                {/* <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Message Type"
                                        variant="outlined"
                                        value={messageType}
                                        onChange={(e) => setMessageType(e.target.value)}
                                        fullWidth

                                    />
                                </Col> */}

                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Document Date (UTC)"
                                        variant="outlined"
                                        value={documentDate}
                                        onChange={(e) => setDocumentDate(e.target.value)}
                                        fullWidth

                                    />
                                </Col>

                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Source Connectivity Profile"
                                        variant="outlined"
                                        value={sourceConnectivityProfile}
                                        onChange={(e) => setSourceConnectivityProfile(e.target.value)}
                                        fullWidth

                                    />
                                </Col>

                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Source Connectivity Protocol"
                                        variant="outlined"
                                        value={sourceConnectivityProtocol}
                                        onChange={(e) => setSourceConnectivityProtocol(e.target.value)}
                                        fullWidth

                                    />
                                </Col>

                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Tp Profile Contract"
                                        variant="outlined"
                                        value={tpProfileContract}
                                        onChange={(e) => setTpProfileContract(e.target.value)}
                                        fullWidth

                                    />
                                </Col>

                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Sender Id"
                                        variant="outlined"
                                        value={senderId}
                                        onChange={(e) => setSenderId(e.target.value)}
                                        fullWidth

                                    />
                                </Col>

                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Sender Profile"
                                        variant="outlined"
                                        value={senderProfile}
                                        onChange={(e) => setSenderProfile(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Receiver Id"
                                        variant="outlined"
                                        value={receiverId}
                                        onChange={(e) => setReceiverId(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Receiver Profile"
                                        variant="outlined"
                                        value={receiverProfile}
                                        onChange={(e) => setReceiverProfile(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Map Name"
                                        variant="outlined"
                                        value={mapName}
                                        onChange={(e) => setMapName(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Destination Connectivity Profile"
                                        variant="outlined"
                                        value={destinationConnectivityProfile}
                                        onChange={(e) => setDestinationConnectivityProfile(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Destination Connectivity Protocol"
                                        variant="outlined"
                                        value={destinationConnectivityProtocol}
                                        onChange={(e) => setDestinationConnectivityProtocol(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="In File Size"
                                        variant="outlined"
                                        value={inFileSize}
                                        onChange={(e) => setInFileSize(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Out File Size"
                                        variant="outlined"
                                        value={outFileSize}
                                        onChange={(e) => setOutFileSize(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                {/* <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="File Name"
                                        variant="outlined"
                                        value={fileName}
                                        onChange={(e) => setFileName(e.target.value)}
                                        fullWidth

                                    />
                                </Col> */}
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Original File Name"
                                        variant="outlined"
                                        value={originalFileName}
                                        onChange={(e) => setOriginalFileName(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                {/* <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Document Source Url"
                                        variant="outlined"
                                        value={documentSourceUrl}
                                        onChange={(e) => setDocumentSourceUrl(e.target.value)}
                                        fullWidth

                                    />
                                </Col> */}
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="Connectivity Type"
                                        variant="outlined"
                                        value={connectivityType}
                                        onChange={(e) => setConnectivityType(e.target.value)}
                                        fullWidth

                                    />
                                </Col>
                                {/* <Col md={12} className="mb-3">
                                    <MDSelect
                                        defaultValue={isProcess} value={isProcess}
                                        label="Is Process" variant="outlined" onChange={(e) => {
                                            setIsProcess(e.target.value);
                                        }}
                                        data={
                                            [
                                                { label: "Yes", value: true },
                                                { label: "No", value: false }
                                            ]
                                        } />
                                </Col>
                                <Col md={12} className="mb-3">
                                    <MDSelect
                                        defaultValue={isValid} value={isValid}
                                        label="Is Valid" variant="outlined" onChange={(e) => {
                                            setIsValid(e.target.value);
                                        }}
                                        data={
                                            [
                                                { label: "Yes", value: true },
                                                { label: "No", value: false }
                                            ]
                                        } />

                                </Col>
                                <Col md={12} className="mb-3">
                                    <TextField
                                        type="text"
                                        label="File Type"
                                        variant="outlined"
                                        value={fileType}
                                        onChange={(e) => setFileType(e.target.value)}
                                        fullWidth

                                    />
                                </Col> */}
                            </Row>
                        </MDBox>
                    }


                    {
                        currentPage == "error-warning-info" &&
                        <MDBox component="form" role="form">

                            <Row>
                                <Col md="12" className="mb-3">
                                    <MDSelect
                                        label="Select Type" variant="outlined"
                                        onChange={(e) => { setType(e.target.value) }}
                                        value={type}

                                        data={[
                                            { label: "ERROR", value: "ERROR" },
                                            { label: "INFO", value: "INFO" },
                                            { label: "WARNING", value: "WARNING" }
                                        ]}
                                    />

                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        value={code}
                                        type="text"
                                        label="Code"
                                        variant="outlined"
                                        onChange={(e) => setCode(e.target.value)}
                                        fullWidth
                                    />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        value={message}
                                        type="text"
                                        label="Message"
                                        variant="outlined"
                                        onChange={(e) => setMessage(e.target.value)}
                                        fullWidth
                                    />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <MDSelect
                                        defaultValue={requiredNotification} value={requiredNotification}
                                        label="Required Notification" variant="outlined" onChange={(e) => {
                                            setRequiredNotification(e.target.value);
                                        }}
                                        data={
                                            [
                                                { label: "Yes", value: true },
                                                { label: "No", value: false }
                                            ]
                                        } />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        value={email}
                                        type="email"
                                        label="Email"
                                        variant="outlined"
                                        onChange={(e) => setEmail(e.target.value)}
                                        fullWidth
                                    />
                                </Col>
                                <Col md="12" className="mb-3">
                                    <TextField
                                        value={tradingPartnerId}
                                        type="text"
                                        label="Trading Partner ID"
                                        variant="outlined"
                                        onChange={(e) => setTradingPartnerId(e.target.value)}
                                        fullWidth
                                    /></Col>
                            </Row>
                        </MDBox>
                    }

                </MDBox>
            </Drawer>
        </React.Fragment >
    )
}
