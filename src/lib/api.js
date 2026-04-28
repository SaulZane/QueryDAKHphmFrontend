import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8004';

export async function queryVehicleInfo(sfzmhm, input_code) {
    try {
        const response = await axios.post(`${API_BASE_URL}/check`, {
            sfzmhm: sfzmhm,
            input_code: input_code
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        console.error('查询失败:', error);
        throw error;
    }
}

export async function queryClsbdhInfo(clsbdh, input_code) {
    try {
        const response = await axios.post(`${API_BASE_URL}/checkclsbdh`, {
            clsbdh: clsbdh,
            input_code: input_code
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        console.error('查询失败:', error);
        throw error;
    }
}

export async function getVerificationCode() {
    try {
        const response = await axios.get(`${API_BASE_URL}/rd`);
        if (response.data.status === 'success') {
            return response.data.data;
        } else {
            throw new Error('获取验证码失败');
        }
    } catch (error) {
        console.error('获取验证码失败:', error);
        throw error;
    }
}

export async function validateIdCard(sfzmhm) {
    try {
        const response = await axios.post(`${API_BASE_URL}/validate_code`, {
            sfzmhm: sfzmhm
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data.data;
    } catch (error) {
        console.error('身份证验证失败:', error);
        throw error;
    }
} 

export async function validateUscCode(usc_code) {
    try {
        const response = await axios.post(`${API_BASE_URL}/validate_usc`, {
            usc_code: usc_code
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data.data;
    } catch (error) {
        console.error('统一社会信用代码验证失败:', error);
        throw error;
    }
}

export async function validateVinCode(vin) {
    try {
        const response = await axios.post(`${API_BASE_URL}/validate_vin`, {
            vin: vin
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data.data;
    } catch (error) {
        console.error('VIN码验证失败:', error);
        throw error;
    }
}
export async function queryHistoryInfo(sfzmhm, input_code) {
    try {
        const response = await axios.post(`${API_BASE_URL}/check_history`, {
            sfzmhm: sfzmhm,
            input_code: input_code
        });
        return response.data.data;
    } catch (error) {
        console.error('历史车查询失败:', error);
        throw error;
    }
}

export async function querySealInfo(sfzmhm, input_code) {
    try {
        const response = await axios.post(`${API_BASE_URL}/check_seal`, {
            sfzmhm: sfzmhm,
            input_code: input_code
        });
        return response.data;
    } catch (error) {
        console.error('查封信息查询失败:', error);
        throw error;
    }
}

export async function logExport(param_type, query_param) {
    try {
        const response = await axios.post(`${API_BASE_URL}/log_export`, {
            param_type: param_type,
            query_param: query_param
        });
        return response.data;
    } catch (error) {
        console.error('记录导出日志失败:', error);
        throw error;
    }
}

