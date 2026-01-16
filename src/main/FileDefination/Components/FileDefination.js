import { Avatar, Button, Card, Grid, Icon, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Tooltip, Typography } from '@mui/material'
import MDBox from 'components/MDBox'
import MDButton from 'components/MDButton'
import MDTypography from 'components/MDTypography'
import DashboardLayout from 'examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from 'examples/Navbars/DashboardNavbar'
import React, { useEffect, useState } from 'react'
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
import { deleteFile, getFileList } from '../action'
import DirectionsIcon from '@mui/icons-material/Directions';
import DeleteModal from 'main/Master/modals/DeleteModal'
import { setCurrentFileName } from '../reducer'
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterDialog from 'common/Components/FilterDialog'
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';

export default function FileDefination() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [controller] = useMaterialUIController();
    const { sidenavColor, darkMode } = controller;

    const common_color = useSelector(store => store.common.common_color)
    const accessToken = useSelector(store => store.common.access_token)
    const fileList = useSelector(store => store.filedefination.fileList)

    const [open, setOpen] = useState(false);
    const [openDDFile, setopenDDFile] = useState(false);
    const [viewFileModal, setviewFileModal] = useState(false);
    const [type, settype] = useState('add');
    const [currentProfile, setcurrentProfile] = useState({});
    const [openDeleteModal, setopenDeleteModal] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [openFilterDialog, setopenFilterDialog] = useState(false);

    const [file_profile_name, setfile_profile_name] = useState("")
    const [file_format, setfile_format] = useState('')
    const [status, setstatus] = useState(null);

    const [order_by, setorder_by] = useState('')
    const [order_type, setorder_type] = useState('')
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        if (accessToken) {
            dispatch(getFileList(accessToken))
        }
    }, [accessToken])

    const onDelete = () => {
        dispatch(deleteFile(accessToken, currentProfile.id));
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

        if (status !== null) {
            body["status"] = status
        }
        if (file_format) {
            body["file_format"] = file_format
        }
        if (file_profile_name) {
            body["file_profile_name"] = file_profile_name
        }

        dispatch(getFileList(accessToken, body))
        setopenFilterDialog(false);
    }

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
                                    Custom File Profile List
                                </MDTypography>

                                {fileList.count ? <Tooltip title="Export" ><DownloadForOfflineIcon fontSize='medium' color='white' style={{ cursor: "pointer" }} onClick={() => { onApplyFilter(1, true,) }} /></Tooltip> : ""}

                            </MDBox>
                            <MDBox p={1}>
                                <Customize_DataTable
                                    count={fileList.count}
                                    rows={fileList.results}
                                    onPageChange={(page) => { onApplyFilter(page) }}
                                    handleSort={true}
                                    onHandleSort={(e) => { setorder_by(e.field); setorder_type(e.sort); setIsSubmitted(true); }}
                                    columns={[
                                        {

                                            field: "action", headerName: "Actions", width: 125, renderCell: (row) => <Typography>
                                                <Tooltip title="Edit" ><EditIcon fontSize="small" style={{ cursor: "pointer", }} onClick={() => { setopenDDFile(true); setcurrentProfile(row.row); settype("edit"); }} /></Tooltip>
                                                <Tooltip title="Delete" ><DeleteIcon fontSize="small" style={{ marginLeft: 8, cursor: "pointer" }} onClick={() => { setopenDeleteModal(true); setcurrentProfile(row.row) }} /></Tooltip>

                                                <Link onClick={() => { dispatch(setCurrentFileName(row.row.file_profile_name)); }} to={`/custom-file-profile/file-defination/${row.row.id}`}>
                                                    <Tooltip title="Go To File Defination"  ><DirectionsIcon fontSize="small" style={{ marginLeft: 8, cursor: "pointer" }} /></Tooltip>
                                                </Link>

                                            </Typography>
                                        },
                                        {
                                            field: "status", renderCell: (row) => <MDBox >
                                                {
                                                    row.row.status ?
                                                        <Tooltip title="Active">
                                                            <ToggleOnIcon color="success" fontSize="large" />
                                                        </Tooltip> :
                                                        <Tooltip title="Inactive">
                                                            <ToggleOffIcon color="error" fontSize="large" />
                                                        </Tooltip>
                                                }
                                            </MDBox>, headerName: "Status", width: 90
                                        },

                                        { field: "file_format", headerName: "File Format", width: 150 },
                                        { field: "file_profile_name", headerName: "Custom File Profile Name", width: 200 },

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
                currentPage={"file_profile"}
                onSubmit={(status, file_profile_name, file_format) => {

                    setfile_profile_name(file_profile_name);
                    setfile_format(file_format);
                    setstatus(status);
                    setIsSubmitted(true);

                }}
                onReset={() => {
                    setstatus(null);
                    setfile_profile_name("")
                    setfile_format("")
                    dispatch(getFileList(accessToken))
                }}
            />

            <Tooltip title="Create File Profile " placement="top" onClick={() => { setopenDDFile(true); settype("add"); }} >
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

            <CreateFileDefinationModal open={openDDFile} handleClose={() => { setopenDDFile(false); setcurrentProfile({}) }} type={type} selectedIndex={selectedIndex} currentFile={currentProfile}
                onCreate={() => { setopenDDFile(false); }} />

            <DeleteModal open={openDeleteModal} handleClose={() => { setopenDeleteModal(false) }} onConfirm={() => { onDelete(); }} />


        </DashboardLayout>
    )
}
