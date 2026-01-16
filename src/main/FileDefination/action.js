import { NOTIFICATION_COLOUR } from "lib/Constants"
import { REQUEST_METHOD } from "lib/Constants"
import { fetchApi } from "lib/Utils"
import { onSetNotification } from "redux/action"
import { setLoading } from "redux/reducer"
import { setFileList, setFileTagList, setStandardFileProfileListt } from "./reducer"
import { PAGE_SIZE } from "lib/Constants"
import { RESPONSE_TYPE } from "lib/Constants"

export const createFile = (accessToken, body) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/non/edi/contract`,
            `/edi/v1/file/definition/post`,
            accessToken,
            REQUEST_METHOD.POST,
            (successResponse) => {
                dispatch(getFileList(accessToken));
                dispatch(onSetNotification(NOTIFICATION_COLOUR.SUCCESS, "Custom File Profile Created Successfully", true))
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body
        )
    }
}

export const getFileList = (accessToken, body = { "page": 1, "page_size": PAGE_SIZE }) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            `/edi/v1/file/definition/filter/list`,
            accessToken,
            REQUEST_METHOD.POST,
            (successResponse) => {
                if (body.export == true) {
                    dispatch(onSetNotification(NOTIFICATION_COLOUR.SUCCESS, "Your document will be downloaded shortly!", true));

                    let blobResponse = URL.createObjectURL(successResponse);
                    const downloadLink = document.createElement("a");
                    downloadLink.download = `${new Date().getTime()}.xls`;
                    downloadLink.href = blobResponse;
                    document.body.appendChild(downloadLink);
                    downloadLink.click();
                }
                else {
                    dispatch(setFileList(successResponse))
                }
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body, true, body.export == true ? RESPONSE_TYPE.BLOB : RESPONSE_TYPE.JSON
        )
    }
}

export const updateFile = (accessToken, body, id) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/non/edi/contract`,
            `/edi/v1/file/definition/${id}`,
            accessToken,
            REQUEST_METHOD.PATCH,
            (successResponse) => {
                dispatch(getFileList(accessToken));
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body
        )
    }
}

export const deleteFile = (accessToken, id) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/non/edi/contract`,
            `/edi/v1/file/definition/${id}`,
            accessToken,
            REQUEST_METHOD.DELETE,
            (successResponse) => {
                dispatch(getFileList(accessToken));
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Custom File Profile Deleted Successfully", true))
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, null, true, RESPONSE_TYPE.NULL
        )
    }
}



// Standard File Profile Actions


export const createStandardFileProfile = (accessToken, body) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/non/edi/contract`,
            `/edi/v1/structure`,
            accessToken,
            REQUEST_METHOD.POST,
            (successResponse) => {
                dispatch(getStandardFileProfile(accessToken));
                dispatch(onSetNotification(NOTIFICATION_COLOUR.SUCCESS, "Standard File Profile Created Successfully", true))
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body
        )
    }
}

export const getStandardFileProfile = (accessToken, body = { "page": 1, "page_size": PAGE_SIZE }) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            `/edi/v1/structure/filter/list`,
            accessToken,
            REQUEST_METHOD.POST,
            (successResponse) => {
                if (body.export == true) {
                    dispatch(onSetNotification(NOTIFICATION_COLOUR.SUCCESS, "Your document will be downloaded shortly!", true));

                    let blobResponse = URL.createObjectURL(successResponse);
                    const downloadLink = document.createElement("a");
                    downloadLink.download = `${new Date().getTime()}.xls`;
                    downloadLink.href = blobResponse;
                    document.body.appendChild(downloadLink);
                    downloadLink.click();
                }
                else {
                    dispatch(setStandardFileProfileListt(successResponse))
                }
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body, true, body.export == true ? RESPONSE_TYPE.BLOB : RESPONSE_TYPE.JSON
        )
    }
}

export const updateStandardFileProfile = (accessToken, body, id) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/non/edi/contract`,
            `/edi/v1/structure/${id}`,
            accessToken,
            REQUEST_METHOD.PATCH,
            (successResponse) => {
                dispatch(onSetNotification(NOTIFICATION_COLOUR.SUCCESS, "Standard File Profile Updated Successfully", true))
                dispatch(getStandardFileProfile(accessToken));
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body
        )
    }
}

export const deleteStandardFileProfile = (accessToken, id) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/non/edi/contract`,
            `/edi/v1/structure/${id}`,
            accessToken,
            REQUEST_METHOD.DELETE,
            (successResponse) => {
                dispatch(getStandardFileProfile(accessToken));
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "Standard File Profile Deleted Successfully", true))
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, null, true, RESPONSE_TYPE.NULL
        )
    }
}





export const createFileTag = (accessToken, body) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/data/def/file`,
            `/edi/v1/file/definition/details/post`,
            accessToken,
            REQUEST_METHOD.POST,
            (successResponse) => {
                dispatch(getFileTag(accessToken, { "page": 1, "page_size": PAGE_SIZE, "ddf": body.ddf }));
                dispatch(onSetNotification(NOTIFICATION_COLOUR.SUCCESS, "File Defination Created Successfully", true))
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body
        )
    }
}

export const updateFileTag = (accessToken, body, id) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/data/def/file`,
            `/edi/v1/file/definition/details/${id}`,
            accessToken,
            REQUEST_METHOD.PATCH,
            (successResponse) => {
                dispatch(getFileTag(accessToken, { "page": 1, "page_size": PAGE_SIZE, "ddf": body.ddf }));
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body
        )
    }
}

export const deleteFileTag = (accessToken, id, ddf) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/non/edi/contract`,
            `/edi/v1/file/definition/details/${id}`,
            accessToken,
            REQUEST_METHOD.DELETE,
            (successResponse) => {
                dispatch(getFileTag(accessToken, { "page": 1, "page_size": PAGE_SIZE, "ddf": ddf }));
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, "File Defination Deleted Successfully", true))
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, null, true, RESPONSE_TYPE.NULL
        )
    }
}

export const getFileTag = (accessToken, body = { "page": 1, "page_size": PAGE_SIZE }) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/data/def/file/filter/list`,
            `/edi/v1/file/definition/details/filter/list`,
            accessToken,
            REQUEST_METHOD.POST,
            (successResponse) => {
                if (body.export == true) {
                    dispatch(onSetNotification(NOTIFICATION_COLOUR.SUCCESS, "Your document will be downloaded shortly!", true));

                    let blobResponse = URL.createObjectURL(successResponse);
                    const downloadLink = document.createElement("a");
                    downloadLink.download = `${new Date().getTime()}.xls`;
                    downloadLink.href = blobResponse;
                    document.body.appendChild(downloadLink);
                    downloadLink.click();
                }
                else {
                    dispatch(setFileTagList(successResponse))
                }
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, body, true, body.export == true ? RESPONSE_TYPE.BLOB : RESPONSE_TYPE.JSON
        )
    }
}

export const updateFileSequence = (accessToken, file_id, updated_order_index, id) => {
    return function (dispatch) {
        dispatch(setLoading(true))
        fetchApi(
            // `/edi/v1/data/def/file`,
            `/edi/v1/file/def/details/sequencing/`,
            accessToken,
            REQUEST_METHOD.POST,
            (successResponse) => {
                dispatch(getFileTag(accessToken, { "page": 1, "page_size": PAGE_SIZE, "ddf": id }));
                dispatch(setLoading(false));
            },
            (error) => {
                dispatch(setLoading(false))
                dispatch(onSetNotification(NOTIFICATION_COLOUR.DANGER, error, true))
            }, { "file_id": file_id, "updated_order_index": updated_order_index }
        )
    }
}