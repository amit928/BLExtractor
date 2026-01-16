import { Card, Grid, Icon, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Pagination, Tooltip, Typography } from '@mui/material'
import MDBox from 'components/MDBox'
import MDButton from 'components/MDButton'
import MDTypography from 'components/MDTypography'
import DashboardLayout from 'examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from 'examples/Navbars/DashboardNavbar'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import Customize_DataTable from '../../../common/Components/Cutomize_Datatable';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import { handleDateTime } from 'lib/Utils'
import { useMaterialUIController } from 'context'
import { handleColor } from 'lib/Utils'
import { listItems } from 'lib/Constants'
import ViewFileListModal from '../Modals/ViewFileListModal'
import { deleteFileTag, getFileTag, updateFileSequence } from '../action'
import CreateFileTagModal from '../Modals/CreateFileTagModal'
import DeleteModal from 'main/Master/modals/DeleteModal'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import FilterDialog from 'common/Components/FilterDialog'
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import { BASEURL } from 'lib/Constants'
import { onSetNotification } from 'redux/action'
import { NOTIFICATION_COLOUR } from 'lib/Constants'
import { setCurrentFileName } from '../reducer'
import { PAGE_SIZE } from 'lib/Constants'
import PandaLoader from 'common/loaders/PandaLoader'

var x = [
    { field: "is_required", headerName: "Is Required", width: "7%" },
    { field: "path", headerName: "Path", width: "8%" },
    { field: "value_check", headerName: "Value Check", width: "8%" },
    { field: "value", headerName: "Value", width: "6%" },
    { field: "is_looping", headerName: "Is Looping", width: "7%" },
    { field: "max_loop", headerName: "Max Loop Count", width: "10%" },
    { field: "data_type", headerName: "Data Type", width: "7%" },
    { field: "format_regex", headerName: "Format Regex", width: "9%" },
    { field: "min_length", headerName: "Min Length", width: "8%" },
    { field: "max_length", headerName: "Max Length", width: "7%" },
    { field: "created_on", headerName: "Created On (UTC)", width: "8%" },
    { field: "created_by", headerName: "Created By", width: "10%" },
    { field: "modified_on", headerName: "Modified On (UTC)", width: "10%" },
    { field: "modified_by", headerName: "Modified By", width: "12%" },
]


export default function FileTags() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [controller] = useMaterialUIController();
    const { sidenavColor, darkMode } = controller;

    const { id } = useParams();

    const common_color = useSelector(store => store.common.common_color)
    const accessToken = useSelector(store => store.common.access_token)
    const fileTagList = useSelector(store => store.filedefination.fileTagList)
    const currentFileName = useSelector(store => store.filedefination.currentFileName)

    const [open, setOpen] = useState(false);
    const [openDDFile, setopenDDFile] = useState(false);
    const [viewFileModal, setviewFileModal] = useState(false);
    const [type, settype] = useState('add');
    const [currentProfile, setcurrentProfile] = useState({});
    const [openDeleteModal, setopenDeleteModal] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [openFilterDialog, setopenFilterDialog] = useState(false);

    const [sortField, setsortField] = useState("");
    const [sortOrder, setsortOrder] = useState(1);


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

    const [order_by, setorder_by] = useState('')
    const [order_type, setorder_type] = useState('')
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        if (currentFileName) {
            localStorage.setItem("currentFileName", currentFileName);
        }
        else {
            const serializedState = localStorage.getItem("currentFileName")
            dispatch(setCurrentFileName(serializedState))
        }
    }, [currentFileName])

    useEffect(() => {
        if (isSubmitted) {
            onApplyFilter();
            setIsSubmitted(false); // Reset the flag after calling onApplyFilter
        }
    }, [isSubmitted])


    useEffect(() => {
        if (accessToken) {
            dispatch(getFileTag(accessToken, { "page": 1, "page_size": PAGE_SIZE, "ddf": id }))
        }
    }, [accessToken])


    const onApplyFilter = (page = 1, export_status = false) => {
        var body = {
            "page": page,
            "page_size": 10,
            "ddf": id
        }
        if (path) {
            body["path"] = path
        }
        if (value) {
            body["value"] = value
        }
        if (value_check !== null) {
            body["value_check"] = value_check
        }
        if (is_required !== null) {
            body["is_required"] = is_required
        }
        if (data_type) {
            body["data_type"] = data_type
        }
        if (format_regex) {
            body["format_regex"] = format_regex
        }
        if (min_length) {
            body["min_length"] = min_length
        }
        if (max_length) {
            body["max_length"] = max_length
        }
        if (is_looping !== null) {
            body["is_looping"] = is_looping
        }
        if (max_looping) {
            body["max_loop"] = max_looping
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

        dispatch(getFileTag(accessToken, body))
        setopenFilterDialog(false);
    }

    const dynamicStyle = {
        '--dynamic-color': common_color.TEXT_COLOR,
    };

    return (
        <DashboardLayout>
            <DashboardNavbar currentHeaderTitle={currentFileName} />
            <MDBox >
                <Grid container spacing={4} flex={1} mt={1} >

                    <Grid item md={12} >
                        <Card sx={{ height: '100%' }}>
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
                                    File Defination List
                                </MDTypography>

                                {fileTagList.count ? <Tooltip title="Export" ><DownloadForOfflineIcon fontSize='medium' color='white' style={{ cursor: "pointer" }} onClick={() => { onApplyFilter(1, true,) }} /></Tooltip> : ""}
                            </MDBox>

                            {
                                (fileTagList.results && fileTagList.results.length > 0) ?
                                    <DataTable
                                        stripedRows
                                        style={{ marginTop: 15, paddingInline: 20, overflowX: "auto" }}
                                        value={fileTagList.results}
                                        reorderableRows
                                        resizableColumns
                                        sortField={sortField}
                                        sortOrder={sortOrder}

                                        onSort={(e) => {
                                            setorder_by(e.sortField); setorder_type(e.sortOrder == 1 ? "asc" : "desc"); setIsSubmitted(true);
                                        }}

                                        onRowReorder={(e) => {
                                            fileTagList.results && fileTagList.results.length > 0 &&
                                                dispatch(updateFileSequence(accessToken, fileTagList.results[e.dragIndex].id, fileTagList.results[e.dropIndex].order_index, id))
                                        }}
                                    >
                                        <Column rowReorder style={{ width: '4%', paddingInline: 15, paddingBlock: 7 }} />
                                        <Column
                                            body={(row) =>
                                                <Typography style={{ fontSize: 13, paddingRight: 10 }}>
                                                    <Tooltip title="Edit" ><EditIcon fontSize="small" color='black' style={{ cursor: "pointer", }} onClick={() => { setOpen(true); setcurrentProfile(row); settype("edit"); }} /></Tooltip>
                                                    <Tooltip title="Delete" ><DeleteIcon fontSize="small" color='black' style={{ marginLeft: 5, cursor: "pointer" }} onClick={() => { setopenDeleteModal(true); setcurrentProfile(row) }} /></Tooltip>
                                                </Typography>} header="Actions" frozen style={{ padding: 7, fontSize: 13, }}
                                        />
                                        {
                                            x.length > 0 && x.map((col, index) => {

                                                if (col.field == 'is_required' || col.field == 'value_check' || col.field == 'is_looping') {
                                                    return <Column key={index} columnKey={col.field} field={col.field} body={(row) => <Typography style={{ fontSize: 13 }}>{row[col.field] ? "Yes" : "No"}</Typography>} header={col.headerName} style={{ padding: 7, fontSize: 13, width: col.width }} sortable />
                                                }
                                                else if (col.field == 'created_on' || col.field == 'modified_on') {
                                                    return <Column key={index} columnKey={col.field} field={col.field} body={(row) => <Typography style={{ fontSize: 13 }}>{handleDateTime(row[col.field])}</Typography>} header={col.headerName} style={{ padding: 7, fontSize: 13, width: col.width }} sortable />
                                                }
                                                else {
                                                    return <Column key={index} columnKey={col.field} field={col.field} header={col.headerName} style={{ padding: 7, fontSize: 13, width: col.width }} sortable />
                                                }
                                            })
                                        }

                                    </DataTable>
                                    :

                                    <div style={{ paddingBlock: 10 }}>
                                        <PandaLoader />
                                        <MDTypography fontSize={13} textAlign="center" mt={1} >
                                            No Data Found
                                        </MDTypography>
                                    </div>}

                            {(fileTagList.results && fileTagList.results.length > 0) && <Pagination count={Math.ceil(fileTagList.count / PAGE_SIZE)} color={sidenavColor} showFirstButton showLastButton
                                onChange={(e, page) => { onApplyFilter(page) }}
                                style={{ ...dynamicStyle, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }}
                            />}
                        </Card>


                    </Grid>
                </Grid>
            </MDBox>


            <Tooltip title="Filter" placement="top" onClick={() => {
                setopenFilterDialog(true); settype("add");
            }} >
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
                currentPage={"file_defination"}
                onSubmit={(path, value, value_check, is_required, data_type, format_regex, min_length, max_length, is_looping, max_loop) => {

                    setpath(path);
                    setvalue(value);
                    setvalue_check(value_check);
                    setis_required(is_required);
                    setdata_type(data_type);
                    setformat_regex(format_regex);
                    setmin_length(min_length);
                    setmax_length(max_length);
                    setis_looping(is_looping);
                    setmax_looping(max_loop);
                    setIsSubmitted(true);

                }}
                onReset={() => {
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
                    dispatch(getFileTag(accessToken, { "page": 1, "page_size": PAGE_SIZE, "ddf": id }))
                }}
            />

            <Tooltip title="Create File Defination" placement="top" onClick={() => { setOpen(true); settype("add"); }} >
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

            <CreateFileTagModal open={open} handleClose={() => { setOpen(false); setcurrentProfile({}) }} type={type} selectedIndex={selectedIndex} currentFileTag={currentProfile} onCreate={() => { setOpen(false); }} />

            {/* <ViewFileListModal open={viewFileModal} handleClose={() => { setviewFileModal(false) }} type={type} selectedIndex={selectedIndex} /> */}

            <DeleteModal open={openDeleteModal} handleClose={() => { setopenDeleteModal(false) }} onConfirm={() => { dispatch(deleteFileTag(accessToken, currentProfile.id, id)); setopenDeleteModal(false); }} />

        </DashboardLayout>
    )
}
