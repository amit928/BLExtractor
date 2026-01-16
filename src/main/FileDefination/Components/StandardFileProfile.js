import { Avatar, Button, Card, Dialog, DialogContent, DialogTitle, Grid, Icon, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Paper, Tooltip, Typography } from '@mui/material'
import MDBox from 'components/MDBox'
import MDButton from 'components/MDButton'
import MDTypography from 'components/MDTypography'
import DashboardLayout from 'examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from 'examples/Navbars/DashboardNavbar'
import React, { useEffect, useRef, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Customize_DataTable from '../../../common/Components/Cutomize_Datatable';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import { handleDateTime } from 'lib/Utils'
import { useMaterialUIController } from 'context'
import { handleColor } from 'lib/Utils'
import { listItems } from 'lib/Constants'
import CreateFileDefinationModal from '../Modals/CreateFileDefinationModal'
import { deleteFile, deleteStandardFileProfile, getStandardFileProfile } from '../action'
import DirectionsIcon from '@mui/icons-material/Directions';
import DeleteModal from 'main/Master/modals/DeleteModal'
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterDialog from 'common/Components/FilterDialog'
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';
import BallotIcon from '@mui/icons-material/Ballot';
import CreateStandardFileProfile from '../Modals/CreateStandardFileProfile'
import CloseIcon from '@mui/icons-material/Close';

export default function StandardFileProfile() {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const componentRef = useRef(null);

    const [controller] = useMaterialUIController();
    const { sidenavColor, darkMode } = controller;

    const common_color = useSelector(store => store.common.common_color)
    const accessToken = useSelector(store => store.common.access_token)
    const standardFileProfileList = useSelector(store => store.filedefination.standardFileProfileList)

    const [open, setOpen] = useState(false);
    const [openDDFile, setopenDDFile] = useState(false);
    const [viewFileModal, setviewFileModal] = useState(false);
    const [type, settype] = useState('add');
    const [currentProfile, setcurrentProfile] = useState({});
    const [openDeleteModal, setopenDeleteModal] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [openFilterDialog, setopenFilterDialog] = useState(false);
    const [currentPayload, setCurrentPayload] = useState('')
    const [openPayloadDialog, setopenPayloadDialog] = useState(false)
    const [search_text, setsearch_text] = useState('');

    const [file_profile_name, setfile_profile_name] = useState("")
    const [file_format, setfile_format] = useState('')
    const [status, setstatus] = useState(null);
    
    const [message_version, setmessage_version] = useState("")
    const [standard, setstandard] = useState('')
    const [message_type, setmessage_type] = useState('');

    const [order_by, setorder_by] = useState('')
    const [order_type, setorder_type] = useState('')
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        if (accessToken) {
            dispatch(getStandardFileProfile(accessToken))
        }
    }, [accessToken])

    const onDelete = () => {
        dispatch(deleteStandardFileProfile(accessToken, currentProfile.id));
        setopenDeleteModal(false);
    }

    useEffect(() => {
        if (isSubmitted) {
            onApplyFilter();
            setIsSubmitted(false); // Reset the flag after calling onApplyFilter
        }
    }, [isSubmitted])

    const onApplyFilter = (page = 1, export_status = false) => {

        var body = {
            "page_size": 10
        }
        if (page) {
            body["page"] = page
        }
        if (export_status) {
            body["export"] = export_status
        }
        if (order_by) {
            body['order_by'] = order_by
        }
        if (order_type) {
            body["order_type"] = order_type
        }

        if (message_version) {
            body["message_version"] = message_version
        }
        if (standard) {
            body["standard"] = standard
        }
        if (message_type) {
            body["message_type"] = message_type
        }

        dispatch(getStandardFileProfile(accessToken, body))
        setopenFilterDialog(false);
    }



    const handleMapSetupOutputResult = (result) => {
        var x = result ? currentPayload.includes("~") ? result.split("~") : currentPayload.includes("'") ? result.split("'") : [] : []
        return x
    }

    const highlightText = (text, searchTerm) => {
        if (!searchTerm) return text;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        return text.split(regex).map((part, index) =>
            regex.test(part) ? <mark key={index} style={{ backgroundColor: "yellow", fontWeight: "bold" }}>{part}</mark> : part
        );
    };

    return (

        <DashboardLayout>
            <DashboardNavbar />
            <MDBox >
                <Grid container spacing={4} flex={1} mt={1} >
                    <Grid item md={12} >
                        <Card>
                            <MDBox
                                mx={2}
                                mt={-3}
                                py={1}
                                px={2}
                                variant="gradient"
                                bgColor={sidenavColor}
                                borderRadius="lg"
                                coloredShadow={sidenavColor}
                                style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
                            >
                                <MDTypography fontSize={14} fontWeight="light" color="white" >
                                    Standard File Profile List
                                </MDTypography>

                                {standardFileProfileList.count ? <Tooltip title="Export" ><DownloadForOfflineIcon fontSize='medium' color='white' style={{ cursor: "pointer" }} onClick={() => { onApplyFilter(1, true,) }} /></Tooltip> : ""}

                            </MDBox>
                            <MDBox p={1}>
                                <Customize_DataTable
                                    count={standardFileProfileList.count}
                                    rows={standardFileProfileList.results}
                                    onPageChange={(page) => { onApplyFilter(page) }}
                                    handleSort={true}
                                    onHandleSort={(e) => { setorder_by(e.field); setorder_type(e.sort); setIsSubmitted(true); }}
                                    columns={[
                                        {

                                            field: "action", headerName: "Actions", width: 125, renderCell: (row) => <Typography>
                                                <Tooltip title="Edit" ><EditIcon fontSize="small" style={{ cursor: "pointer", }} onClick={() => { setopenDDFile(true); setcurrentProfile(row.row); settype("edit"); }} /></Tooltip>
                                                <Tooltip title="Delete" ><DeleteIcon fontSize="small" style={{ marginLeft: 8, cursor: "pointer" }} onClick={() => { setopenDeleteModal(true); setcurrentProfile(row.row) }} /></Tooltip>
                                            </Typography>
                                        },
                                        { field: "standard", headerName: "EDI Standard", width: 150 },

                                        { field: "message_version",  renderCell: (row) => <Typography fontSize={13} fontWeight={'light'}>{`${row.row.message_version ?? ''}${row.row.message_release_num ?? ''}${row.row.message_controlling_agency ?? ''}`}</Typography>,  headerName: "Message Version", width: 180 },

                                        { field: "message_type", headerName: "Message Type", width: 180 },
                                        { field: "payload", renderCell: (row) => <Tooltip title="Payload" ><BallotIcon fontSize="medium" className='ms-3' style={{ cursor: "pointer" }} color={sidenavColor} onClick={() => { setopenPayloadDialog(true); setCurrentPayload(JSON.stringify(row.row.payload, null, 2)) }} /></Tooltip>, headerName: "Payload", width: 130 },

                                        { field: "created_on", renderCell: (row) => <Typography fontSize={13} fontWeight={'light'}>{row.row.created_on && handleDateTime(row.row.created_on)}</Typography>, headerName: "Created On (UTC)", width: 185 },
                                        { field: "created_by", headerName: "Created By", width: 160 },
                                        { field: "modified_on", renderCell: (row) => <Typography fontSize={13} fontWeight={'light'}>{row.row.modified_on && handleDateTime(row.row.modified_on)}</Typography>, headerName: "Modified On (UTC)", width: 180 },
                                        { field: "modified_by", headerName: "Modified By", width: 160 },
                                    ]}
                                />
                            </MDBox>
                        </Card>
                    </Grid>
                </Grid>
            </MDBox>


            <Dialog
                open={openPayloadDialog}
                keepMounted
                onClose={() => { setopenPayloadDialog(false) }}
                aria-describedby="alert-dialog-slide-description"
                maxWidth={'lg'}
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
                            borderRadius="lg"
                            coloredShadow={sidenavColor}
                            style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
                        >
                            <MDTypography fontSize={13} color="white">
                                Payload
                            </MDTypography>

                            
                            <Tooltip title="Close" >
                                <CloseIcon fontSize='medium' color='white' style={{ cursor: "pointer" }} onClick={() => { setopenPayloadDialog(false) }} />
                            </Tooltip>
                        </MDBox>

                    </DialogTitle>

                    <DialogContent>
                        <MDBox px={1}>
                            <MDBox component="form" role="form">
                                <MDBox  >
                                    <Row>
                                        <Col md="12">
                                            <Card style={{ height: 500, padding: "10px 15px", overflow: "auto" }}>
                                                {currentPayload && (currentPayload.includes("~") || currentPayload.includes(`'`)) ?
                                                    <div>
                                                        {
                                                            handleMapSetupOutputResult(currentPayload).length > 0 && handleMapSetupOutputResult(currentPayload).map((item, index) => {
                                                                return handleMapSetupOutputResult(currentPayload).length - 1 !== index && <MDTypography fontSize={13}  fontWeight="regular" style={{ color: common_color.TEXT_COLOR }} key={index}>{highlightText(item, search_text)}{currentPayload.includes("~") ? '~' : currentPayload.includes(`'`) ? `'` : ''}</MDTypography>
                                                            })
                                                        }
                                                    </div>
                                                    :
                                                    <div ref={componentRef}>
                                                        <pre style={{ color: common_color.TEXT_COLOR, fontSize: 14, fontWeight: "normal" }}>{highlightText(currentPayload, search_text)}</pre>
                                                    </div>
                                                }
                                            </Card>
                                        </Col>
                                    </Row>
                                </MDBox>
                            </MDBox>
                        </MDBox>
                    </DialogContent>
                </Paper>
            </Dialog>

            <Tooltip title="Filter" placement="top" onClick={() => { setopenFilterDialog(true); settype("add"); }} >
                <MDBox
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    width="3.25rem"
                    height="3.25rem"
                    bgColor={handleColor(sidenavColor)}
                    shadow="sm"
                    borderRadius="50%"
                    position="fixed"
                    right="2rem"
                    bottom="10.5rem"
                    zIndex={99}
                    color="white"
                    sx={{ cursor: "pointer" }}
                >
                    <FilterAltIcon fontSize="medium" color="inherit" className='ms-1' />
                </MDBox>
            </Tooltip>

            <FilterDialog
                open={openFilterDialog}
                onClose={() => { setopenFilterDialog(false) }}
                currentPage={"standard_file_profile"}
                onSubmit={(standard, message_version, message_type) => {

                    setstandard(standard);
                    setmessage_version(message_version);
                    setmessage_type(message_type);
                    setIsSubmitted(true);

                }}
                onReset={() => {
                    setstandard("");
                    setmessage_version("");
                    setmessage_type("");
                    dispatch(getStandardFileProfile(accessToken))
                }}
            />

            <Tooltip title="Create Standard File Profile " placement="top" onClick={() => { setopenDDFile(true); settype("add"); }} >
                <MDBox
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    width="3.25rem"
                    height="3.25rem"
                    bgColor={handleColor(sidenavColor)}
                    shadow="sm"
                    borderRadius="50%"
                    position="fixed"
                    right="2rem"
                    bottom="6.2rem"
                    zIndex={99}
                    color="white"
                    sx={{ cursor: "pointer" }}
                >
                    <Icon fontSize="medium" color="inherit">
                        add
                    </Icon>
                </MDBox>
            </Tooltip>

            <CreateStandardFileProfile open={openDDFile} handleClose={() => { setopenDDFile(false); setcurrentProfile({}) }} type={type} selectedIndex={selectedIndex} currentFile={currentProfile}
                onCreate={() => { setopenDDFile(false); }} />

            <DeleteModal open={openDeleteModal} handleClose={() => { setopenDeleteModal(false) }} onConfirm={() => { onDelete(); }} />


        </DashboardLayout>
    )
}
