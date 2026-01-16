import { Dialog, DialogContent, DialogTitle, Paper } from '@mui/material'
import MDBox from 'components/MDBox'
import MDTypography from 'components/MDTypography'
import { useMaterialUIController } from 'context'
import { listItems } from 'lib/Constants'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export default function ViewFileListModal({ open, handleClose, onCreate, type, selectedIndex }) {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [controller] = useMaterialUIController();
    const { sidenavColor } = controller;

    const accessToken = useSelector(store => store.common.access_token)
    const common_color = useSelector(store => store.common.common_color)

    const [required_fields, setrequired_fields] = useState([])

    return (
        <React.Fragment>
            <Dialog
                open={open}
                keepMounted
                onClose={handleClose}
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
                                View {listItems[selectedIndex].name}
                            </MDTypography>
                        </MDBox>

                    </DialogTitle>
                    <DialogContent>
                    </DialogContent>
                </Paper>
            </Dialog>
        </React.Fragment>
    )
}
